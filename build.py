# Gộp thành một file chạy độc lập trên Chrome
h=open('index.html').read()
for f in('data.js','words.js','basic.js','lexicon.js','chude.js','skills.js','part12.js','part34.js','part567.js','tranh.js','de.js','de2.js','de3.js','de4.js','de5.js','de6.js','de7.js','de8.js','de9.js','de10.js','de11.js','de12.js','de13.js','tranhde.js','de14.js','de15.js','de16.js','de17.js','de18.js','de19.js','de20.js','de21.js','de22.js','de23.js','de24.js','de25.js','de26.js','denv.js','khode.js','doc.js','kho.js','noiviet.js','nen.js','nguphap.js','lotrinh.js','tuvung.js','tucap.js','tucap5.js','nangcao.js','nghe.js','docthem.js','bac.js','bacnv.js','le.js','pet.js','bieucam.js','haicau.js','dothem.js','dothem2.js','dodep.js','dodep2.js','canh.js','vuan.js','vuan2.js','vuan3.js','vuan4.js','vuan5.js','haidang.js','haidang2.js','haidang3.js','haidang4.js','haidang5.js','taikhoan.js','cham.js','hoithoai.js','tanchuyen.js','phatam.js','denv2.js','denv3.js','app.js'):
    c=open(f).read(); assert '</script' not in c
    t=f'<script src="{f}"></script>'; assert t in h
    h=h.replace(t,'<script>\n'+c+'\n</script>')
import base64
h=h.replace('"haicau.svg"','"data:image/svg+xml;base64,'+base64.b64encode(open('haicau.svg','rb').read()).decode()+'"').replace('<link rel="apple-touch-icon" href="haicau-180.png">\n','')
open('luyen-toeic.html','w').write(h)
