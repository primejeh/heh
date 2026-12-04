function showTime() {
	const timeDisplay = document.getElementById('currentTime');
	if (timeDisplay) {
		timeDisplay.textContent = new Date().toUTCString();
	}
}

showTime();
setInterval(showTime, 1000);

document.querySelectorAll('img').forEach(image => {
	if (image.parentElement.tagName === 'A') return;

	const link = document.createElement('a');
	link.href = 'https://en.wikipedia.org/wiki/Pinniped';
	link.setAttribute('aria-label', 'Visit Pokémon.com');
	image.before(link);
	link.appendChild(image);
});

const commentForm = document.getElementById('commentForm');
if (commentForm) {
	const commentList = document.getElementById('commentList');
	const storageKey = 'homepageComments';
	let comments = [];

	try {
		const storedComments = JSON.parse(localStorage.getItem(storageKey) || '[]');
		if (Array.isArray(storedComments)) {
			comments = storedComments.filter(comment =>
				comment && typeof comment.name === 'string' && typeof comment.text === 'string'
			);
		}
	} catch (error) {
		comments = [];
	}

	function renderComments() {
		commentList.replaceChildren();
		comments.forEach(comment => {
			const item = document.createElement('li');
			const author = document.createElement('strong');
			const text = document.createElement('p');

			author.textContent = comment.name;
			text.textContent = comment.text;
			item.append(author, text);
			commentList.appendChild(item);
		});
	}

	renderComments();

	commentForm.addEventListener('submit', function (event) {
		event.preventDefault();

		const nameInput = document.getElementById('commentName');
		const commentInput = document.getElementById('commentInput');
		const name = nameInput.value.trim();
		const text = commentInput.value.trim();
		if (!name || !text) return;

		comments.push({ name, text });
		renderComments();
		try {
			localStorage.setItem(storageKey, JSON.stringify(comments));
		} catch (error) {
			// Keep the comment visible for this page even if storage is unavailable.
		}
		commentForm.reset();
	});
}
