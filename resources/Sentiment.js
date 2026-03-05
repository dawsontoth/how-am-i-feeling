import { pipeline } from '@huggingface/transformers';
import { Resource } from 'harperdb';

let classifier = pipeline('sentiment-analysis', 'Xenova/twitter-roberta-base-sentiment-latest');

export class Sentiment extends Resource {
	static loadAsInstance = false;

	async post(target, body) {
		target.checkPermission = false;
		const { text } = body;

		if (!text) {
			return new Response('Text input is required', { status: 400 });
		}

		try {
			if (classifier.then) {
				classifier = await classifier;
			}
			return await classifier(text);
		} catch (error) {
			return new Response(`Error analyzing sentiment: ${error.message}`, { status: 500 });
		}
	}
}
