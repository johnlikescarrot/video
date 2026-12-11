#!/usr/bin/env python3
"""Orchestrate the full video build: audio -> slides -> video."""
import subprocess
import sys
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def run(script):
    print(f"\n===== Running {script} =====")
    subprocess.run([sys.executable, os.path.join(HERE, script)], check=True)


def main():
    run("generate_audio.py")
    run("generate_slides.py")
    run("build_video.py")
    print("\nBuild complete. Final video at output/final_video.mp4")


if __name__ == "__main__":
    main()
