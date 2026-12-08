#!/usr/bin/env python3
"""Copy uploaded media (window.BLOB in more.js) into media/<id>/<file>, from a folder (e.g. on the SSD) or a ZIP.

Usage:  python3 tools/sync-media-from-export.py "<folder or .zip>"

Files are matched by sha256 against tools/blob-manifest.json, so names inside the export don't matter.
Only missing or different files are written. Nothing is deleted.
"""
import hashlib, json, os, sys, zipfile
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(os.path.join(root, 'tools', 'blob-manifest.json')))
by_sha = {}
for key, m in man.items():
    by_sha.setdefault(m['sha256'], []).append(key)

def need(key, sha):
    p = os.path.join(root, 'media', key)
    return not (os.path.exists(p) and hashlib.sha256(open(p, 'rb').read()).hexdigest() == sha)

def write(key, data):
    p = os.path.join(root, 'media', key)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'wb').write(data)

src = os.path.expanduser(sys.argv[1])
found = set(); written = 0
def handle(data):
    global written
    sha = hashlib.sha256(data).hexdigest()
    for key in by_sha.get(sha, []):
        found.add(key)
        if need(key, sha): write(key, data); written += 1

if zipfile.is_zipfile(src):
    with zipfile.ZipFile(src) as z:
        for info in z.infolist():
            if not info.is_dir(): handle(z.read(info))
else:
    for d, _, files in os.walk(src):
        for n in files:
            if n.startswith('.') or not n.lower().endswith(('.jpg', '.jpeg', '.mp4', '.png', '.webp')): continue
            handle(open(os.path.join(d, n), 'rb').read())

missing = [k for k, m in man.items() if k not in found and need(k, m['sha256'])]
print(f'written {written}, matched {len(found)} of {len(man)}, still missing {len(missing)}')
for k in missing[:50]: print('  missing', k)
