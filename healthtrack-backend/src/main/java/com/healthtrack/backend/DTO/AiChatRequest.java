package com.healthtrack.backend.DTO;

import jakarta.validation.constraints.NotNull;

import jakarta.validation.constraints.Size;

public record AiChatRequest( @NotNull @Size(max=500)  String  question ,java.util.List<AiChatMessage> history) {
  

}
