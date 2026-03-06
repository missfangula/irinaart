# Push to GitHub using SSH key at ~/.ssh/github
REMOTE_IRINAART := git@github.com:missfangula/irinaart.git
SSH_KEY := $(HOME)/.ssh/github

.PHONY: dev push copy

dev:
	npm run dev

push:
	@git remote add irinaart $(REMOTE_IRINAART) 2>/dev/null || true
	GIT_SSH_COMMAND="ssh -i $(SSH_KEY) -o IdentitiesOnly=yes" git push irinaart HEAD:main

# Copy project to another path without node_modules (for irinaart repo)
COPY_DEST := /Users/philipkrause/code/src/github.com/missfangula/irinaart
copy:
	@mkdir -p $(COPY_DEST)
	rsync -a --delete \
		--exclude=node_modules \
		--exclude=.next \
		--exclude=out \
		--exclude=.git \
		--exclude=.env.local \
		--exclude=.vercel \
		. $(COPY_DEST)/
