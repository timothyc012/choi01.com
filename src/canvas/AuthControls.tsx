import React from 'react';
import { LogIn, LogOut } from 'lucide-react';
import type { CanvasAuth } from './useCanvasAuth';

type FlushablePersistence = { readonly flush: () => Promise<void>; readonly beforeSignIn?: () => boolean | Promise<boolean> };

interface Props {
  readonly auth: CanvasAuth;
  readonly persistence: FlushablePersistence;
}

/** Board chrome: a Google sign-in button, or the signed-in user with sign-out. The save-status badge lives in the left chrome piece. */
export const AuthControls: React.FC<Props> = ({ auth, persistence }) => {
  if (!auth.configured || auth.loading) return null;

  if (!auth.user) {
    const switchAccount = auth.notice !== null;
    const signIn = async () => {
      if (persistence.beforeSignIn && !(await persistence.beforeSignIn())) return;
      if (switchAccount) await auth.signOut(); else await auth.signIn();
    };
    return (
      <button
        type="button"
        className="gc-button gc-button-primary"
        onClick={() => void signIn()}
        title={switchAccount ? '로그아웃 후 허용된 Google 계정으로 다시 로그인합니다' : 'Google 계정으로 로그인하면 작업이 자동으로 저장됩니다'}
      >
        <LogIn className="gc-icon" />
        <span>{switchAccount ? '다른 계정으로 로그인' : 'Google로 로그인'}</span>
      </button>
    );
  }

  const label = auth.user.name ?? auth.user.email ?? '로그인됨';
  const signOut = async () => {
    try {
      await persistence.flush();
      await auth.signOut();
    } catch (cause) {
      window.alert(`저장되지 않은 작업이 있어 로그아웃하지 않았습니다.\n${cause instanceof Error ? cause.message : '저장 상태를 확인해 주세요.'}`);
    }
  };
  return (
    <div className="gc-auth" data-canvas-auth>
      {auth.user.avatarUrl
        ? <img className="gc-avatar" src={auth.user.avatarUrl} alt="" referrerPolicy="no-referrer" />
        : <span className="gc-avatar gc-avatar-fallback" aria-hidden="true">{label.slice(0, 1).toUpperCase()}</span>}
      <button type="button" className="gc-button gc-button-quiet" onClick={() => void signOut()} title={`${label} · 로그아웃`}>
        <LogOut className="gc-icon" />
        <span>로그아웃</span>
      </button>
    </div>
  );
};
