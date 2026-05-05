const GRAVITY_AI_API_KEY = process.env.NEXT_PUBLIC_GRAVITY_AI_API_KEY;

export async function analyzeMultimodalEmotion(data: any) {
  try {
    // Check if API key is available and not placeholder
    if (
      !GRAVITY_AI_API_KEY ||
      GRAVITY_AI_API_KEY.includes("your_api_key_here")
    ) {
      // Return mock response for demo purposes
      return {
        fused_emotion: "balanced",
        confidence: 0.75,
        modalities_used: ["text", "face", "voice"],
        overall_wellbeing: 72,
      };
    }

    // This is a placeholder for Gravity AI multimodal fusion endpoint
    const response = await fetch(
      "https://api.gravity-ai.com/v1/models/emotion-fusion/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GRAVITY_AI_API_KEY}`,
        },
        body: JSON.stringify(data),
      },
    );

    if (!response.ok) {
      throw new Error(`Gravity AI API error: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Gravity AI Fusion Error:", error);
    // Return fallback mock response
    return {
      fused_emotion: "neutral",
      confidence: 0.6,
      modalities_used: ["text"],
      overall_wellbeing: 65,
    };
  }
}

export async function analyzeTextGravity(text: string) {
  try {
    // Check if API key is available and not placeholder
    if (
      !GRAVITY_AI_API_KEY ||
      GRAVITY_AI_API_KEY.includes("your_api_key_here")
    ) {
      // Return mock response for demo purposes
      return {
        wellbeing_score: Math.floor(Math.random() * 30) + 60, // Random score between 60-90
        emotional_state: "balanced",
        recommendations: [
          "Practice mindfulness",
          "Stay hydrated",
          "Get adequate sleep",
        ],
      };
    }

    const response = await fetch(
      "https://api.gravity-ai.com/v1/models/text-emotion/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GRAVITY_AI_API_KEY}`,
        },
        body: JSON.stringify({ text, context: "mental_wellness" }),
      },
    );

    if (!response.ok) {
      throw new Error(`Gravity AI API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Gravity AI Text Error:", error);
    // Return fallback mock response
    return {
      wellbeing_score: 70,
      emotional_state: "neutral",
      recommendations: [
        "Take deep breaths",
        "Practice self-care",
        "Connect with loved ones",
      ],
    };
  }
}

export async function analyzeFaceGravity(imageBase64: string) {
  try {
    // Check if API key is available and not placeholder
    if (
      !GRAVITY_AI_API_KEY ||
      GRAVITY_AI_API_KEY.includes("your_api_key_here")
    ) {
      // Return mock response for demo purposes
      return {
        dominant_emotion: "happy",
        confidence: 0.85,
        wellbeing_score: 82,
        facial_features: {
          smile_intensity: 0.8,
          eye_contact: 0.9,
          facial_tension: 0.2,
        },
      };
    }

    const response = await fetch(
      "https://api.gravity-ai.com/v1/models/face-emotion/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GRAVITY_AI_API_KEY}`,
        },
        body: JSON.stringify({ image: imageBase64, modality: "face" }),
      },
    );

    if (!response.ok) {
      throw new Error(`Gravity AI API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Gravity AI Face Error:", error);
    // Return fallback mock response
    return {
      dominant_emotion: "neutral",
      confidence: 0.7,
      facial_features: {
        smile_intensity: 0.5,
        eye_contact: 0.8,
        facial_tension: 0.3,
      },
    };
  }
}

// Smart voice emotion analysis based on audio features
function analyzeVoiceFeaturesForEmotion(features: any) {
  const {
    volume = 50,
    pitch = 150,
    speechRate = 120,
    rms = 0.1,
    maxAmp = 0.3,
    transcription = "",
    duration = 10,
  } = features;

  const isHighEnergy = volume > 55 || speechRate > 130;
  const isLowEnergy = volume < 30 || speechRate < 90;
  const isHighPitch = pitch > 180;
  const isLowPitch = pitch < 100;
  const isStable = maxAmp < 0.5;
  const isVaried = rms > 0.08;

  let sentimentScore = 0;
  let hasEmotionalWords = false;

  const positiveWords = [
    "happy", "great", "wonderful", "excited", "love", "amazing",
    "fantastic", "awesome", "good", "nice", "well", "fine", "okay",
  ];
  const negativeWords = [
    "sad", "angry", "frustrated", "disappointed", "hate", "terrible",
    "awful", "scared", "bad", "stressed", "worried", "anxious", "tired",
    "lonely", "upset", "depressed", "down", "horrible", "miserable",
  ];
  const calmWords = [
    "peaceful", "relaxed", "calm", "serene", "quiet", "still", "meditative",
  ];

  const lowerTranscript = transcription.toLowerCase();

  positiveWords.forEach((word) => {
    if (lowerTranscript.includes(word)) {
      sentimentScore += 2;
      hasEmotionalWords = true;
    }
  });
  negativeWords.forEach((word) => {
    if (lowerTranscript.includes(word)) {
      sentimentScore -= 2;
      hasEmotionalWords = true;
    }
  });
  calmWords.forEach((word) => {
    if (lowerTranscript.includes(word)) {
      sentimentScore += 1;
      hasEmotionalWords = true;
    }
  });

  let dominantEmotion = "Neutral";
  let confidenceScore = 0.6;
  let stressScore = 40;
  let energyLevel = 55;
  let wellbeingIndex = 72;
  let vocalPatterns = ["Balanced", "Measured"];

  if (hasEmotionalWords) {
    if (sentimentScore >= 4) {
      dominantEmotion = "Happy";
      confidenceScore = 0.88;
      stressScore = 15;
      energyLevel = Math.max(60, volume);
      wellbeingIndex = 88;
      vocalPatterns = ["Uplifting", "Positive", "Bright"];
    } else if (sentimentScore >= 2) {
      dominantEmotion = isHighEnergy ? "Happy" : "Calm";
      confidenceScore = 0.80;
      stressScore = 20;
      energyLevel = Math.max(50, volume);
      wellbeingIndex = 80;
      vocalPatterns = ["Warm", "Positive", "Steady"];
    } else if (sentimentScore <= -2) {
      if (isLowEnergy || volume < 30) {
        dominantEmotion = "Sad";
        confidenceScore = 0.82;
        stressScore = 60;
        energyLevel = Math.min(35, volume);
        wellbeingIndex = 42;
        vocalPatterns = ["Soft", "Melancholic", "Subdued"];
      } else if (isHighEnergy) {
        dominantEmotion = "Angry";
        confidenceScore = 0.85;
        stressScore = 78;
        energyLevel = Math.max(70, volume);
        wellbeingIndex = 30;
        vocalPatterns = ["Intense", "Sharp", "Tense"];
      } else {
        dominantEmotion = "Anxious";
        confidenceScore = 0.75;
        stressScore = 65;
        energyLevel = 45;
        wellbeingIndex = 50;
        vocalPatterns = ["Tense", "Unsteady", "Strained"];
      }
    } else {
      // sentimentScore is -1 or 0 with emotional words
      dominantEmotion = isLowEnergy ? "Sad" : "Neutral";
      confidenceScore = 0.68;
      stressScore = isLowEnergy ? 50 : 40;
      energyLevel = Math.round(volume);
      wellbeingIndex = isLowEnergy ? 55 : 65;
      vocalPatterns = isLowEnergy ? ["Quiet", "Reflective"] : ["Measured", "Balanced"];
    }
  } else {
    // No emotional words — rely purely on audio features
    if (isHighEnergy && isHighPitch) {
      dominantEmotion = "Surprise";
      confidenceScore = 0.72;
      stressScore = 35;
      energyLevel = 75;
      wellbeingIndex = 68;
      vocalPatterns = ["Dynamic", "Varied", "Expressive"];
    } else if (isHighEnergy) {
      dominantEmotion = "Energetic";
      confidenceScore = 0.70;
      stressScore = 30;
      energyLevel = Math.round(volume);
      wellbeingIndex = 70;
      vocalPatterns = ["Active", "Lively"];
    } else if (isLowEnergy && isLowPitch) {
      dominantEmotion = "Sad";
      confidenceScore = 0.68;
      stressScore = 50;
      energyLevel = 25;
      wellbeingIndex = 48;
      vocalPatterns = ["Quiet", "Subdued", "Soft"];
    } else if (isStable && !isVaried) {
      dominantEmotion = "Calm";
      confidenceScore = 0.72;
      stressScore = 20;
      energyLevel = 45;
      wellbeingIndex = 75;
      vocalPatterns = ["Steady", "Peaceful", "Warm"];
    } else {
      dominantEmotion = "Neutral";
      confidenceScore = 0.65;
      stressScore = 40;
      energyLevel = Math.round(volume);
      wellbeingIndex = 65;
      vocalPatterns = ["Measured", "Balanced"];
    }
  }

  return {
    dominant_emotion: dominantEmotion,
    confidence: confidenceScore,
    stress_score: stressScore,
    energy_level: energyLevel,
    wellbeing_index: wellbeingIndex,
    vocal_patterns: vocalPatterns,
    voice_features: {
      pitch_variation: isVaried ? 0.8 : isStable ? 0.3 : 0.5,
      speech_rate: Math.min(1, speechRate / 200),
      volume_stability: isStable ? 0.8 : 0.5,
    },
  };
}

export async function analyzeVoiceGravity(features: any) {
  try {
    // Check if API key is available and not placeholder
    if (
      !GRAVITY_AI_API_KEY ||
      GRAVITY_AI_API_KEY.includes("your_api_key_here")
    ) {
      // Use intelligent mock analysis based on actual audio features
      return analyzeVoiceFeaturesForEmotion(features);
    }

    const response = await fetch(
      "https://api.gravity-ai.com/v1/models/voice-emotion/predict",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GRAVITY_AI_API_KEY}`,
        },
        body: JSON.stringify({ ...features, modality: "voice" }),
      },
    );

    if (!response.ok) {
      throw new Error(`Gravity AI API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Gravity AI Voice Error:", error);
    // Use intelligent fallback analysis
    return analyzeVoiceFeaturesForEmotion(features);
  }
}
