const textInput = document.getElementById('text-input');
const analyzeButton = document.getElementById('analyze-button');
const resultContainer = document.getElementById('result-container');
const sentimentResult = document.getElementById('sentiment-result');
const confidenceResult = document.getElementById('confidence-result');
const loading = document.getElementById('loading');
const errorContainer = document.getElementById('error');
const errorMessage = document.getElementById('error-message');

analyzeButton.addEventListener('click', async () => {
	const text = textInput.value.trim();
	if (!text) return;

	// Reset state
	resultContainer.classList.add('hidden');
	errorContainer.classList.add('hidden');
	loading.classList.remove('hidden');
	analyzeButton.disabled = true;

	try {
		const response = await fetch('/Sentiment', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ text }),
		});

		if (!response.ok) {
			const errorText = await response.text();
			throw new Error(errorText || `Error ${response.status}`);
		}

		const datas = await response.json();
		const data = datas[0];
		sentimentResult.textContent = data.label;
		confidenceResult.textContent = `${(data.score * 100).toFixed(1)}%`;
		resultContainer.classList.remove('hidden');
	} catch (err) {
		errorMessage.textContent = err.message;
		errorContainer.classList.remove('hidden');
	} finally {
		loading.classList.add('hidden');
		analyzeButton.disabled = false;
	}
});
