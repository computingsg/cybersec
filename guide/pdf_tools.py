"""Small helpers for build.js. Needs: pip install pypdf segno
  pdf_tools.py qr                 reads a JSON list of addresses, writes a JSON object of SVG pictures
  pdf_tools.py pages FILE         writes the page number of every place that a link points to, and the page count
  pdf_tools.py finish FILE        reads JSON with title and marks ([level, title, page]), and adds bookmarks to the file
"""
import io, json, sys

def qr(urls):
    import segno
    out = {}
    for u in urls:
        b = io.BytesIO()
        segno.make(u, error='m').save(b, kind='svg', border=0, dark='#16305c', xmldecl=False, svgns=True, omitsize=True)
        out[u] = b.getvalue().decode()
    return out

def pages(path):
    from pypdf import PdfReader
    r = PdfReader(path)
    return {'count': len(r.pages), 'at': {k.lstrip('/'): r.get_destination_page_number(d) + 1 for k, d in r.named_destinations.items()}}

def finish(path, job):
    from pypdf import PdfWriter
    from pypdf.generic import NameObject, DictionaryObject, BooleanObject
    w = PdfWriter(clone_from=path)
    w.add_metadata({'/Title': job['title'], '/Author': 'ComputingSG', '/Subject': job['subject']})
    last = {}
    for level, title, page in job['marks']:
        last[level] = w.add_outline_item(title, page - 1, parent=last.get(level - 1), is_open=level == 0)
    w.root_object[NameObject('/PageMode')] = NameObject('/UseOutlines')
    w.root_object[NameObject('/ViewerPreferences')] = DictionaryObject({NameObject('/DisplayDocTitle'): BooleanObject(True)})
    w.write(path)

if __name__ == '__main__':
    what = sys.argv[1]
    if what == 'qr': json.dump(qr(json.load(sys.stdin)), sys.stdout)
    elif what == 'pages': json.dump(pages(sys.argv[2]), sys.stdout)
    elif what == 'finish': finish(sys.argv[2], json.load(sys.stdin))
