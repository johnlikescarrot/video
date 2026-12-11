#!/usr/bin/env python3
"""Render a long-form, timed 720p Vietnamese literature practice-exam video."""
from __future__ import annotations
import argparse, json, math, os, shutil, subprocess, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 720
BG = (13, 25, 42)
PANEL = (22, 39, 60)
PAPER = (244, 239, 222)
INK = (27, 39, 51)
MUTED = (173, 189, 199)
ACCENT = (226, 168, 93)
TEAL = (123, 194, 176)
FONT_PATHS = [
    "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
FONT_BOLD_PATHS = [
    "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]

def font(size, bold=False):
    for p in FONT_BOLD_PATHS if bold else FONT_PATHS:
        if Path(p).exists(): return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def wrap(draw, text, fnt, width):
    lines=[]
    for para in text.split("\n"):
        if not para: lines.append(""); continue
        words=para.split(); line=""
        for word in words:
            test=(line+" "+word).strip()
            if draw.textbbox((0,0), test, font=fnt)[2] <= width: line=test
            else:
                if line: lines.append(line)
                line=word
        if line: lines.append(line)
    return lines

def draw_wrapped(draw, text, xy, fnt, fill, width, spacing=12):
    x,y=xy
    for line in wrap(draw,text,fnt,width):
        draw.text((x,y),line,font=fnt,fill=fill)
        y += fnt.size+spacing
    return y

def base_slide(section, counter=None):
    im=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(im)
    # restrained editorial frame and warm accent rule
    d.rectangle((0,0,W,9),fill=ACCENT)
    d.text((64,42),"VĂN HỌC · LỚP 10",font=font(18,True),fill=TEAL)
    d.text((W-64,42),section.upper(),font=font(17,True),fill=MUTED,anchor="ra")
    d.line((64,80,W-64,80),fill=(52,72,88),width=2)
    if counter: d.text((64,H-43),counter,font=font(15),fill=MUTED)
    return im,d

def panel(d, box, fill=PAPER, radius=24): d.rounded_rectangle(box,radius=radius,fill=fill)

def card(slide, heading, body, section, kicker="", counter=None, paper=True):
    im,d=base_slide(section,counter); x1,y1,x2,y2=(76,112,1204,660)
    panel(d,(x1,y1,x2,y2), PAPER if paper else PANEL)
    ink=INK if paper else PAPER; muted=(89,104,113) if paper else MUTED
    y=150
    if kicker:
        d.text((120,y),kicker.upper(),font=font(17,True),fill=(132,93,48) if paper else ACCENT); y+=38
    y=draw_wrapped(d,heading,(120,y),font(34,True),ink,1000,10)+26
    draw_wrapped(d,body,(120,y),font(24),ink,1000,13)
    return im

def poem_slide(poem, exam_minutes):
    im,d=base_slide("ĐỌC NGỮ LIỆU · 08:00", "Đọc chậm một lượt, sau đó trở lại văn bản khi làm câu hỏi.")
    panel(d,(76,104,1204,667),PAPER)
    d.text((118,129),poem["title"],font=font(29,True),fill=INK)
    d.text((118,169),poem["author"],font=font(15),fill=(103,111,112))
    # Two balanced columns maintain generous line spacing and readable 720p text.
    for i, stanza in enumerate(poem["stanzas"]):
        col=i%2; row=i//2; x=120+col*535; y=220+row*137
        for j,line in enumerate(stanza): d.text((x,y+j*36),line,font=font(21),fill=INK)
    d.rounded_rectangle((120,590,1158,615),radius=12,fill=(219,215,201))
    d.rounded_rectangle((120,590,1158,615),radius=12,outline=(191,182,159),width=1)
    d.text((120,628),"Ngữ liệu thơ nguyên tác biên soạn riêng cho đề luyện tập này.",font=font(14),fill=(103,111,112))
    return im

def question_slide(q, total):
    im,d=base_slide("ĐỌC HIỂU · CÂU %02d / 10"%q["id"],"Thời gian gợi ý: %d phút · %s · %.1f điểm"%(q["minutes"],q["level"],q["points"]))
    d.text((84,113),"CÂU %02d"%q["id"],font=font(19,True),fill=ACCENT)
    d.text((1196,113),"%.1f ĐIỂM"%q["points"],font=font(18,True),fill=TEAL,anchor="ra")
    panel(d,(76,158,1204,625),PAPER)
    draw_wrapped(d,q["text"],(130,218),font(33,True),INK,1010,18)
    return im

def countdown_filter(duration):
    # Countdown and progress bar are evaluated over presentation timestamps.
    mins=duration//60
    return ("fps=15,drawbox=x=80:y=700:w=1120:h=6:color=0x34485A:t=fill,"
            f"drawbox=x=80:y=700:w='1120*(1-t/{duration})':h=6:color=0xE2A85D:t=fill,"
            "drawtext=fontfile='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf':"
            f"text='%{{eif\\:trunc(max(0\\,{duration}-t)/60)\\:d\\:2}}:%{{eif\\:trunc(max(0\\,{duration}-t))%60\\:d\\:2}}':"
            "x=1070:y=612:fontsize=28:fontcolor=0x1B2733:box=1:boxcolor=0xF4EFDE@0.8:boxborderw=10:"
            "enable='between(t,1,999999)'")

def run(cmd):
    p=subprocess.run(cmd,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
    if p.returncode: raise RuntimeError(f"Command failed: {' '.join(map(str,cmd))}\n{p.stderr[-4000:]}")

def render(data, output, preview=False):
    if not shutil.which("ffmpeg"): raise RuntimeError("ffmpeg is required to render the MP4")
    output=Path(output); output.parent.mkdir(parents=True,exist_ok=True)
    scenes=[]
    with tempfile.TemporaryDirectory(prefix="lit-video-") as tmp:
        tmp=Path(tmp)
        def add(image, seconds, label):
            path=tmp/f"slide-{len(scenes):02d}.png"; image.save(path)
            scenes.append((path,seconds,label))
        add(card(data["title"],data["subtitle"]+"\n\nĐề luyện tập · thời lượng toàn video 100 phút\n\nBình tĩnh đọc, xác định yêu cầu, rồi trình bày bằng tiếng nói riêng.","MỞ ĐẦU","ĐỀ LUYỆN TẬP · 2026–2027", "Hết phần mở đầu · bắt đầu 90 phút làm bài"),data["opening_minutes"]*60,"Mở đầu")
        add(poem_slide(data["poem"],data["exam_minutes"]),8*60,"Đọc văn bản")
        for q in data["reading_questions"]: add(question_slide(q,len(data["reading_questions"])),q["minutes"]*60,f"Câu {q['id']}")
        add(card("PHẦN II · VIẾT",data["writing"]["prompt"],"VIẾT · 4,0 ĐIỂM",f"{data['writing']['minutes']} PHÚT", "Câu 11 · Bài văn nghị luận","Đọc lại bài, sửa câu chữ trước khi nộp"),data["writing"]["minutes"]*60,"Viết")
        for item in data["reflection"]: add(card(item["title"],item["text"],"TỰ ĐÁNH GIÁ","SAU GIỜ LÀM BÀI", "Phần tham khảo sau thời gian làm bài"),data["closing_minutes"]*60//len(data["reflection"]),"Tự đánh giá")
        if preview:
            scenes=[(p,min(4,s)) for p,s,_ in scenes]
        segments=[]
        for idx,(img,seconds,label) in enumerate(scenes):
            out=tmp/f"part-{idx:02d}.mp4"
            run(["ffmpeg","-hide_banner","-loglevel","error","-y","-loop","1","-framerate","1","-i",str(img),"-t",str(seconds),"-vf",countdown_filter(seconds),"-an","-c:v","libx264","-preset","ultrafast","-tune","stillimage","-crf","24","-pix_fmt","yuv420p","-r","15","-g","150","-keyint_min","150","-sc_threshold","0","-threads","2",str(out)])
            segments.append(out)
            print(f"Rendered {idx+1}/{len(scenes)}: {label} ({seconds}s)",flush=True)
        lst=tmp/"concat.txt"
        lst.write_text("".join("file '"+p.as_posix()+"'\n" for p in segments),encoding="utf-8")
        run(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",str(lst),"-c","copy","-movflags","+faststart",str(output)])
    return output

def main():
    ap=argparse.ArgumentParser(); ap.add_argument("--content",default="content/exam.json"); ap.add_argument("--output",default="dist/de-ngu-van-10-hki-2026-2027.mp4"); ap.add_argument("--preview",action="store_true",help="Render a short preview instead of the full timed video")
    args=ap.parse_args(); data=json.loads(Path(args.content).read_text(encoding="utf-8"))
    result=render(data,args.output,args.preview)
    total=data["opening_minutes"]+data["exam_minutes"]+data["closing_minutes"]
    print(f"Created {result} · planned runtime {total} minutes (full build)")
if __name__=="__main__": main()
