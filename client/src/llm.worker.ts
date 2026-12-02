import { pipeline, TextStreamer } from '@huggingface/transformers';

let generator: any = null;

// Initialize the pipeline once

self.addEventListener('message', async (event: MessageEvent) => {
    const { text, modelName } = event.data;

    try {
        if (!generator) {
            self.postMessage({status: 'loading', message: "Downloading model layers..."});
            generator = await pipeline('text-generation', modelName, {
                device: 'webgpu', // Fallback to 'wasm happens automatically if WebGPU is absent'
            })
            self.postMessage({ status: 'ready', message: 'Model fully compiled!'});

        }
        // Stream tokens sequentially back to the React UI conponent
        const streamer = new TextStreamer(generator.tokenizer, {
            skip_prompt: true,
            callback_function: (outputToken: string) => {
                // Send each piece of output back to React component immediatly
                self.postMessage({status: 'update', output: outputToken});
            },
        });

        self.postMessage({ status: 'start' });

        // Execute text generation
        await generator(text, {
            max_new_tokens: 128,
            do_sample: true,
            temperature: 0.7,
            top_p: 0.9,
            repetition_penalty: 1.2,
            no_repeat_ngram_size: 3,
            streamer: streamer,
        });

        self.postMessage({ status: 'done' });

    } catch (error: any) {
        self.postMessage({ status: 'error', message: error.message });
    }
});