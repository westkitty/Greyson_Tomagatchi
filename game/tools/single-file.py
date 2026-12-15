from pathlib import Path
import re
root=Path(__file__).resolve().parent.parent
source=(root/'site'/'index.html').read_text()
for css in ('field-polish.css','field-atelier.css'):
    source=source.replace(f'<link rel="stylesheet" href="{css}">','<style>'+ (root/'site'/css).read_text()+'</style>')
def embed(m):
    p=root/'site'/m.group(1)
    js=p.read_text()
    assert not re.search(r'</script\b',js,re.I),p.name
    return '<script>\n'+js+'\n</script>'
source,count=re.subn(r'<script src="(field-[a-z]+\.js)"></script>',embed,source)
assert count==8
source=re.sub(r'<p class="foot"><a href="pocket.html".*?</p>','<p class="foot">Standalone edition · the current game is entirely inside this file.</p>',source)
source=source.replace('</header>','</header><noscript><p class="prompt">This is a playable HTML game. Download it and open it in a web browser, not a document preview. JavaScript must be enabled.</p></noscript>',1)
notes=(root/'site'/'field-notes.html').read_text()
notes='<h2>'+notes.split('<h2>',1)[1].split('</html>',1)[0]
source=source.replace('</main>','<details class="foot"><summary>50 upgrade notes</summary>'+notes+'</details></main>',1)
out=root/'Lantern-Pocket-Night-Watch.html'
out.write_text(source)
print(out.name,out.stat().st_size)
