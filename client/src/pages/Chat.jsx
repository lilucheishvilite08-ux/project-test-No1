import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import API from "../api/axios";
import "./Chat.css";

const philosophers = {
  socrates: {
    name: "Socrates",
    image: "/images/socr2.png",

    expressions: {
      neutral: {
        normal: "/images/socrates neutral.png",
        talk: "/images/socrates neutral_talk.png",
      },
      happy: {
        normal: "/images/socrates happy.png",
        talk: "/images/socrates happy_talk.png",
      },
      sad: {
        normal: "/images/socrates sad.png",
        talk: "/images/socrates sad_talk.png",
      },
      serious: {
        normal: "/images/socrates serious.png",
        talk: "/images/socrates serious_talk.png",
      },
      surprised: {
        normal: "/images/socrates surprised.png",
        talk: "/images/socrates surprised_talk.png",
      },
      thinking: {
        normal: "/images/socrates thinking.png",
        talk: "/images/socrates thinking_talk.png",
      },
    },
  },
  plato: {
    name: "Plato",
    image: "/images/plato.png",

    expressions: {
      neutral: {
        normal: "/images/plato neutral.png",
        talk: "/images/plato neutral_talk.png",
      },
      happy: {
        normal: "/images/plato happy.png",
        talk: "/images/plato happy_talk.png",
      },
      sad: {
        normal: "/images/plato sad.png",
        talk: "/images/plato sad_talk.png",
      },
      serious: {
        normal: "/images/plato serious.png",
        talk: "/images/plato serious_talk.png",
      },
      surprised: {
        normal: "/images/plato surprised.png",
        talk: "/images/plato surprised_talk.png",
      },
      thinking: {
        normal: "/images/plato thinking.png",
        talk: "/images/plato thinking_talk.png",
      },
    },
  },
  aristotle: {
    name: "Aristotle",
    image: "/images/thearistoteleguy.png",

    expressions: {
      neutral: {
        normal: "/images/aristotle neutral.png",
        talk: "/images/aristotle neutral_talk.png",
      },
      happy: {
        normal: "/images/aristotle happy.png",
        talk: "/images/aristotle happy_talk.png",
      },
      sad: {
        normal: "/images/aristotle sad.png",
        talk: "/images/aristotle sad_talk.png",
      },
      serious: {
        normal: "/images/aristotle serious.png",
        talk: "/images/aristotle serious_talk.png",
      },
      surprised: {
        normal: "/images/aristotle surprised.png",
        talk: "/images/aristotle surprised_talk.png",
      },
      thinking: {
        normal: "/images/aristotle thinking.png",
        talk: "/images/aristotle thinking_talk.png",
      },
    },
  },
  spinoza: {
    name: "Baruch Spinoza",
    image: "/images/SPINOZATHEGOAT.png",

    expressions: {
      neutral: {
        normal: "/images/spinoza-neutral.png",
        talk: "/images/spinoza-neutral-talk.png",
      },

      happy: {
        normal: "/images/spinoza-happy.png",
        talk: "/images/spinoza-happy-talk.png",
      },

      sad: {
        normal: "/images/spinoza-sad.png",
        talk: "/images/spinoza-sad-talk.png",
      },

      serious: {
        normal: "/images/spinoza-serious.png",
        talk: "/images/spinoza-serious-talk.png",
      },

      surprised: {
        normal: "/images/spinoza-surprised.png",
        talk: "/images/spinoza-surprised-talk.png",
      },

      thinking: {
        normal: "/images/spinoza-thinking.png",
        talk: "/images/spinoza-thinking-talk.png",
      },
    },
  },
  nietzsche: {
    name: "Friedrich Nietzsche",
    image: "/images/friedrich.png",

    expressions: {
      neutral: {
        normal: "/images/nietzsche neutral.png",
        talk: "/images/nietzsche neutral_talk.png",
      },
      happy: {
        normal: "/images/nietzsche happy.png",
        talk: "/images/nietzsche happy_talk.png",
      },
      sad: {
        normal: "/images/nietzsche sad.png",
        talk: "/images/nietzsche sad_talk.png",
      },
      serious: {
        normal: "/images/nietzsche serious.png",
        talk: "/images/nietzsche serious_talk.png",
      },
      surprised: {
        normal: "/images/nietzsche surprised.png",
        talk: "/images/nietzsche surprised_talk.png",
      },
      thinking: {
        normal: "/images/nietzsche thinking.png",
        talk: "/images/nietzsche thinking_talk.png",
      },
    },
  },
};

function playBlip(audioContext) {
  if (!audioContext || audioContext.state !== "running") return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "square";
  oscillator.frequency.value = 650;

  gain.gain.setValueAtTime(0.035, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + 0.035,
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.035);
}
function TypewriterText({ text, audioContext, onTypingChange }) {
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    let index = 0;

    setVisibleText("");
    onTypingChange(true);

    const interval = setInterval(() => {
      if (index >= text.length) {
        clearInterval(interval);
        onTypingChange(false);
        return;
      }

      const character = text[index];

      setVisibleText(text.slice(0, index + 1));

      if (character.trim() && index % 2 === 0) {
        playBlip(audioContext);
      }

      index++;
    }, 35);

    return () => {
      clearInterval(interval);
      onTypingChange(false);
    };
  }, [text, audioContext, onTypingChange]);

  return <>{visibleText}</>;
}

function Chat() {
  const [emotion, setEmotion] = useState("neutral");
  const [isTalking, setIsTalking] = useState(false);
  const audioContextRef = useRef(null);
  const { t, i18n } = useTranslation();
  const { characterId, conversationId: routeConversationId } = useParams();
  const philosopher = philosophers[characterId];
  const philosopherName = t(characterId, {
    defaultValue: philosopher?.name || characterId,
  });
  const currentExpression = philosopher.expressions?.[emotion];

  const characterImage = isTalking
    ? currentExpression?.talk || currentExpression?.normal || philosopher.image
    : currentExpression?.normal || philosopher.image;
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [conversationId, setConversationId] = useState(null);

  useEffect(() => {
    // No conversation ID means this is a new chat.
    if (!routeConversationId) {
      setConversationId(null);
      setMessages([]);
      setEmotion("neutral");
      return;
    }

    const loadConversation = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/conversations/${routeConversationId}`);

        const conversation = response.data.conversation;

        setMessages(conversation.messages);
        setConversationId(conversation._id);
        setEmotion("neutral");
      } catch (error) {
        console.error("Could not load conversation:", error);

        setError(t("chatLoadError"));
      } finally {
        setLoading(false);
      }
    };

    loadConversation();
  }, [routeConversationId]);

  if (!philosopher) {
    return <main className="page">{t("philosopherNotFound")}</main>;
  }

  const sendMessage = async (event) => {
    event.preventDefault();

    if (!audioContextRef.current) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (AudioContextClass) {
        audioContextRef.current = new AudioContextClass();
      }
    }

    if (audioContextRef.current?.state === "suspended") {
      await audioContextRef.current.resume();
    }

    const userMessage = input.trim();

    if (!userMessage || loading) return;

    const previousMessages = messages;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage },
    ]);

    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await API.post("/chat", {
        characterId,
        message: userMessage,
        history: previousMessages,
        language: i18n.language,
      });
      const allowedEmotions = [
        "neutral",
        "happy",
        "sad",
        "serious",
        "surprised",
        "thinking",
      ];

      const newEmotion = allowedEmotions.includes(response.data.emotion)
        ? response.data.emotion
        : "neutral";

      setEmotion(newEmotion);

      const newMessages = [
        ...previousMessages,
        { role: "user", text: userMessage },
        { role: "model", text: response.data.reply },
      ];

      setMessages(newMessages);

      // Save the conversation in MongoDB
      try {
        const savedConversation = conversationId
          ? await API.put(`/conversations/${conversationId}`, {
              messages: newMessages,
            })
          : await API.post("/conversations", {
              characterId,
              messages: newMessages,
              title: userMessage.slice(0, 60),
            });

        if (!conversationId) {
          setConversationId(savedConversation.data.conversation._id);
        }
      } catch (saveError) {
        console.error("Could not save conversation:", saveError);
        setError(t("chatSaveError"));
      }
    } catch (error) {
      console.error("Chat request failed:", error);

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="visual-novel">
      <div className="vn-scene">
        <div className="vn-character">
          <img src={characterImage} alt={philosopherName} />
        </div>

        <div className="vn-dialogue">
          <div className="vn-name">{philosopherName}</div>

          <div className="vn-text">
            {messages.length === 0 && (
              <p>{t("chatIntro", { name: philosopherName })}</p>
            )}
            {messages.map((message, index) => (
              <div className={`vn-message ${message.role}`} key={index}>
                <strong>
                  {message.role === "user" ? "You" : philosopherName}
                </strong>

                <p>
                  {message.role === "model" && index === messages.length - 1 ? (
                    <TypewriterText
                      text={message.text}
                      audioContext={audioContextRef.current}
                      onTypingChange={setIsTalking}
                    />
                  ) : (
                    message.text
                  )}
                </p>
              </div>
            ))}

            {loading && (
              <p className="vn-thinking">
                {t("philosopherThinking", { name: philosopherName })}
              </p>
            )}

            {error && <p className="vn-error">{error}</p>}
          </div>

          <form className="vn-input" onSubmit={sendMessage}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t("chatPlaceholder")}
              disabled={loading}
            />

            <button type="submit" disabled={loading || !input.trim()}>
              {t("send")}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Chat;
