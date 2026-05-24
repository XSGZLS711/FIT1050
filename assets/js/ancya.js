(function() {
	var filterButtons = document.querySelectorAll('.filter-button');
	var eventSummary = document.getElementById('event-summary');
	var savedEvent = document.getElementById('saved-event');
	var subscribeForm = document.getElementById('subscribe-form');
	var subscribeMessage = document.getElementById('subscribe-message');

	function updateEvents(filter) {
		var visibleCount = 0;

		if (filter === 'all') {
			$('.event-card').show(500);
			visibleCount = $('.event-card').length;
		} else {
			$('.event-card').each(function() {
				if ($(this).data('category') === filter) {
					$(this).show(500);
					visibleCount++;
				} else {
					$(this).hide(500);
				}
			});
		}

		var label = filter === 'all' ? 'all' : filter;
		eventSummary.textContent = 'Showing ' + visibleCount + ' ' + label + ' event' + (visibleCount === 1 ? '.' : 's.');
	}

	filterButtons.forEach(function(button) {
		button.addEventListener('click', function() {
			filterButtons.forEach(function(otherButton) {
				otherButton.classList.remove('is-active');
				otherButton.setAttribute('aria-pressed', 'false');
			});

			button.classList.add('is-active');
			button.setAttribute('aria-pressed', 'true');
			updateEvents(button.dataset.filter);
		});
	});

	document.querySelectorAll('.save-event').forEach(function(button) {
		button.addEventListener('click', function() {
			var title = button.dataset.title;
			var date = button.dataset.date;
			savedEvent.textContent = 'Saved: ' + title + ' on ' + date + '. Bring a student ID and arrive ten minutes early for sign-in.';
		});
	});

	if (subscribeForm) {
		subscribeForm.addEventListener('submit', function(event) {
			event.preventDefault();

			var emailInput = document.getElementById('subscriber-email');
			var email = emailInput.value.trim();

			if (!email || email.indexOf('@') === -1) {
				subscribeMessage.textContent = 'Enter a valid student email address to subscribe.';
				emailInput.focus();
				return;
			}

			subscribeMessage.textContent = 'Thanks. ANCYA updates will be sent to ' + email + '.';
			subscribeForm.reset();
		});
	}
})();