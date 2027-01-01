import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./Conversations.css";
import { useTranslation } from "react-i18next";

const philosopherData = {
  socrates: {
    name: "Socrates",
    image: "/images/socr2.png",
  },
  plato: {
    name: "Plato",
    image: "/images/plato.png",
  },
  aristotle: {
    name: "Aristotle",
    image: "/images/thearistoteleguy.png",
  },
  spinoza: {
    name: "Spinoza",
    image: "/images/SPINOZATHEGOAT.png",
  },
  nietzsche: {
    name: "Nietzsche",
    image: "/images/friedrich.png",
  },
};

function Conversations() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPhilosopher, setSelectedPhilosopher] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [conversationToDelete, setConversationToDelete] = useState(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await API.get("/conversations");
        setConversations(response.data.conversations);
      } catch (error) {
        console.error("Could not load conversations:", error);
        setError("Could not load your conversations.");
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const deleteConversation = async () => {
    if (!conversationToDelete) return;

    try {
      await API.delete(`/conversations/${conversationToDelete._id}`);

      setConversations((previous) =>
        previous.filter(
          (conversation) => conversation._id !== conversationToDelete._id,
        ),
      );

      setConversationToDelete(null);
    } catch (error) {
      console.error("Could not delete conversation:", error);
      setError("Could not delete this conversation.");
      setConversationToDelete(null);
    }
  };
  const filteredConversations = conversations
    .filter((conversation) => {
      const matchesSearch = conversation.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesPhilosopher =
        selectedPhilosopher === "all" ||
        conversation.characterId === selectedPhilosopher;

      return matchesSearch && matchesPhilosopher;
    })
    .sort((a, b) => {
      const dateA = new Date(a.updatedAt);
      const dateB = new Date(b.updatedAt);

      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

  if (loading) {
    return <main className="page">{t("loadingArchive")}</main>;
  }

  if (error) {
    return <main className="page">{t("archiveError")}</main>;
  }
  return (
    <main className="page conversations-page">
      <header className="archive-header">
        <div className="archive-controls">
          <input
            type="text"
            placeholder={t("searchArchive")}
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <select
            value={selectedPhilosopher}
            onChange={(event) => setSelectedPhilosopher(event.target.value)}
          >
            <option value="all">{t("allPhilosophers")}</option>
            <option value="socrates">{t("socrates")}</option>
            <option value="plato">{t("plato")}</option>
            <option value="aristotle">{t("aristotle")}</option>
            <option value="spinoza">{t("spinoza")}</option>
            <option value="nietzsche">{t("nietzsche")}</option>
          </select>

          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="newest">{t("newestFirst")}</option>
            <option value="oldest">{t("oldestFirst")}</option>
          </select>
        </div>
        <p className="archive-subtitle">{t("archiveSubtitle")}</p>
        <h1>{t("archiveTitle")}</h1>
        <p>{t("archiveDescription")}</p>
      </header>

      {conversations.length === 0 ? (
        <div className="archive-empty">
          <h2>{t("emptyArchive")}</h2>
          <p>{t("emptyArchiveDescription")}</p>
        </div>
      ) : (
        <div className="conversation-list">
          {filteredConversations.map((conversation) => {
            const philosopher = philosopherData[conversation.characterId] || {
              name: conversation.characterId,
              image: "",
            };

            const lastMessage =
              conversation.messages[conversation.messages.length - 1];

            return (
              <article
                className="conversation-card"
                key={conversation._id}
                onClick={() =>
                  navigate(
                    `/chat/${conversation.characterId}/${conversation._id}`,
                  )
                }
              >
                <div className="conversation-portrait">
                  {philosopher.image && (
                    <img src={philosopher.image} alt={philosopher.name} />
                  )}
                </div>

                <div className="conversation-info">
                  <p className="philosopher-name">{philosopher.name}</p>

                  <h2>{conversation.title}</h2>

                  <p className="conversation-preview">
                    {lastMessage?.text || t("noMessages")}
                  </p>

                  <div className="conversation-meta">
                    <span>
                      {t("messageCount", {
                        count: conversation.messages.length,
                      })}
                    </span>

                    <span>
                      {new Date(conversation.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <button
                  className="delete-conversation"
                  type="button"
                  aria-label={`Delete conversation with ${philosopher.name}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    setConversationToDelete(conversation);
                  }}
                >
                  ✕
                </button>
              </article>
            );
          })}
        </div>
      )}
      {conversationToDelete && (
        <div className="delete-modal-overlay">
          <div
            className="delete-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="modal-subtitle">{t("finalGoodbye")}</p>

            <h2>{t("deleteTitle")}</h2>

            <p>
              {t("deleteDescription")}
              <strong> "{conversationToDelete.title}" </strong>
              {t("deleteDescriptionEnd")}
            </p>

            <div className="modal-buttons">
              <button
                className="keep-button"
                onClick={() => setConversationToDelete(null)}
              >
                {t("keepConversation")}
              </button>

              <button
                className="confirm-delete-button"
                onClick={deleteConversation}
              >
                {t("deleteForever")}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Conversations;
