"""Install a per-user launchd recovery check. No credentials in the plist."""
import os
from pathlib import Path
import plistlib
import subprocess
import sys

home = Path.home()
label = "com.choi01.mohemeokji.watchdog"
domain = f"gui/{os.getuid()}"
plist = home/'Library/LaunchAgents'/f'{label}.plist'
log = home/'Library/Logs'/f'{label}.log'
script = Path(__file__).resolve().with_name('update.py')
path = f"{home}/.local/bin:{home}/.opencode/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
config = dict(Label=label,ProgramArguments=[sys.executable,'-B',str(script),'--watchdog'],
              EnvironmentVariables=dict(PATH=path,TZ="Europe/Berlin"),
              StartCalendarInterval=[dict(Weekday=0,Hour=h,Minute=5) for h in (10,14,18)],
              StandardOutPath=str(log),StandardErrorPath=str(log),Umask=0o077)
data = plistlib.dumps(config)
plist.parent.mkdir(parents=True,exist_ok=True)
if plist.exists() and plist.read_bytes()!=data:
    raise SystemExit(f"Existing configuration differs: {plist}")
subprocess.run([sys.executable,'-B',str(script),'--check'],cwd=home,check=True,env=dict(os.environ,PATH=path))
if not plist.exists():
    plist.write_bytes(data)
if subprocess.run(['launchctl','print',domain+'/'+label],capture_output=True).returncode:
    subprocess.run(['launchctl','bootstrap',domain,str(plist)],check=True)
print(domain+'/'+label)

# Independent login and hourly monitor also catches an updater that never launched.
monitor=label+'.notice'
monitor_file=plist.with_name(monitor+'.plist')
settings=dict(Label=monitor,ProgramArguments=[sys.executable,'-B',str(script.with_name('notice.py'))],
              EnvironmentVariables=config['EnvironmentVariables'],StartInterval=3600,RunAtLoad=True,
              StandardOutPath=str(log),StandardErrorPath=str(log),Umask=0o077)
if not monitor_file.exists():
    monitor_file.write_bytes(plistlib.dumps(settings))
elif monitor_file.read_bytes()!=plistlib.dumps(settings):
    raise SystemExit('Existing notice configuration differs')
if subprocess.run(['launchctl','print',domain+'/'+monitor],capture_output=True).returncode:
    subprocess.run(['launchctl','bootstrap',domain,str(monitor_file)],check=True)
print(domain+'/'+monitor)
