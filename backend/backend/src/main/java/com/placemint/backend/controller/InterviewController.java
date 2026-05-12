package com.placemint.backend.controller;

import java.io.IOException;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.placemint.backend.service.OpenAIService;

@RestController
@RequestMapping("/api/interview")
@CrossOrigin(origins = "http://localhost:5173")
public class InterviewController {

    private final OpenAIService openAIService;

    public InterviewController(OpenAIService openAIService) {
        this.openAIService = openAIService;
    }

    @GetMapping("/{type}")
    public String getQuestion(@PathVariable String type) throws IOException {
        return openAIService.generateQuestion(type);
    }
}