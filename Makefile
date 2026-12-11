.PHONY: install preview smoke build clean

install:
	pip install -r requirements.txt

preview:
	python scripts/preview.py

smoke:
	python -m pipeline.build --out dist/smoke --limit 3 --workers 2

build:
	python -m pipeline.build --out dist/video --crf 28 --workers 4

clean:
	rm -rf dist
