"""Recalculate the displayed two-serving recipe estimates from USDA SR Legacy."""
import csv
import io
import json
import sys
import zipfile


def table(archive, name):
    path = f'FoodData_Central_sr_legacy_food_csv_2018-04/{name}.csv'
    with archive.open(path) as raw:
        yield from csv.DictReader(io.TextIOWrapper(raw, encoding='utf-8-sig'))


def verify(recipes, archive):
    fields = ['1008', '1003', '1079', '1093']
    nutrients = {item['id']: {} for recipe in recipes for item in recipe['inputs']}
    names = {row['fdc_id']: row['description'] for row in table(archive, 'food')}
    for row in table(archive, 'food_nutrient'):
        food, field = row['fdc_id'], row['nutrient_id']
        if food in nutrients and field in fields:
            nutrients[food][field] = float(row['amount'])

    for recipe in recipes:
        totals = [0.0] * len(fields)
        for item in recipe['inputs']:
            food = item['id']
            if names[food] != item['food']:
                raise ValueError(f"{recipe['name']}: unexpected food for {food}")
            for i, field in enumerate(fields):
                totals[i] += nutrients[food][field] * item['grams'] / 200
        # The UI shows grams to one decimal, energy and sodium to whole units.
        for value, displayed, tolerance in zip(totals, recipe['displayed'], [0.5, 0.05, 0.05, 0.5]):
            if abs(value - displayed) > tolerance + 1e-8:
                raise ValueError(f"{recipe['name']}: USDA {totals}, displayed {recipe['displayed']}")


if __name__ == '__main__':
    with zipfile.ZipFile(sys.argv[1]) as source:
        verify(json.load(sys.stdin), source)
