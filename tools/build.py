# 使い方: python tools/build.py  → src/ のファイルを1つの index.html にまとめる
import glob,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));S=os.path.join(R,'src')+'/'
order=['core.js','jpmap.js','figs_common.js','figs_rika.js','figs_shakai.js']+sorted(os.path.basename(f) for f in glob.glob(S+'data_*.js'))+['app.js']
js='\n'.join(open(S+f,encoding='utf8').read() for f in order)
css=open(S+'style.css',encoding='utf8').read()
html=f'''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="まるっと理社">
<meta name="theme-color" content="#f6f3ec">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<title>まるっと仕上げ 理科・社会</title>
<style>{css}</style></head>
<body><div id="app"></div>
<script>{js}</script></body></html>'''
open(os.path.join(R,'index.html'),'w',encoding='utf8').write(html);print('index.html',len(html))
