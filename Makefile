SHELL := /bin/sh

.PHONY: install backend frontend dev

install:
	cd frontend && npm install

backend:
	cd backend && php -S 127.0.0.1:8000

frontend:
	cd frontend && npm run dev

dev:
	@echo "Run backend and frontend in separate terminals:"
	@echo "make backend"
	@echo "make frontend"
