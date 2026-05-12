package com.placemint.backend.service;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

@Service
public class OpenAIService {

    @Value("${openai.api.key}")
    private String apiKey;

    private final OkHttpClient client = new OkHttpClient();

    public String generateQuestion(String type) throws IOException {

        String prompt = "Generate one unique " + type +
                " interview question. Return only the question text.";

        String json = """
                {
                  "model": "gpt-5",
                  "input": "%s"
                }
                """.formatted(prompt.replace("\"", "\\\""));

        RequestBody body = RequestBody.create(
                json,
                MediaType.parse("application/json")
        );

        Request request = new Request.Builder()
                .url("https://api.openai.com/v1/responses")
                .addHeader("Authorization", "Bearer " + apiKey)
                .addHeader("Content-Type", "application/json")
                .post(body)
                .build();

        try (Response response = client.newCall(request).execute()) {
            if (response.body() == null) {
                return "Failed to generate question.";
            }

            // For now, return raw JSON response.
            // We can later extract only the question text.
            return response.body().string();
        }
    }
}