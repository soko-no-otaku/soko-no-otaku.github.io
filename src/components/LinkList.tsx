import React from "react";

interface LinkItem {
  command: string;
  iconPath: string;
  service: string;
  account: string;
  url: string;
}

const links: LinkItem[] = [
  {
    command: "READ",
    iconPath:
      "M1 2h5v1h1v1h2V3h1V2h5v11h-5v1H9v1H7v-1H6v-1H1z M3 4v7h3v1h1V5H6V4z M10 4v1H9v7h1v-1h3V4z",
    service: "Bookmeter",
    account: "sokobook",
    url: "https://bookmeter.com/users/980031",
  },
  {
    command: "WATCH",
    iconPath:
      "M1 2h14v12H1z M2 3v2h2V3z M2 7v2h2V7z M2 11v2h2v-2z M12 3v2h2V3z M12 7v2h2V7z M12 11v2h2v-2z M5 4v3h6V4z M5 9v3h6V9z",
    service: "Filmarks",
    account: "sokofilm",
    url: "https://filmarks.com/users/soko_no_otaku",
  },
  {
    command: "ATTEND",
    iconPath:
      "M0 3h16v4h-2v2h2v4H0V9h2V7H0z M10 4v2h1V4z M10 7v2h1V7z M10 10v2h1v-2z M4 6v1h4V6z M4 9v1h3V9z",
    service: "Eventernote",
    account: "sokolive",
    url: "https://www.eventernote.com/users/sokolive",
  },
  {
    command: "EXPLORE",
    iconPath:
      "M5 1h6v1h2v2h1v5h-1v2h-2v2H9v2H7v-2H5v-2H3V9H2V4h1V2h2z M6 4v1H5v2h1v1h4V7h1V5h-1V4z",
    service: "Swarm",
    account: "sokospot",
    url: "https://app.foursquare.com/share/profile/155140995",
  },
];

const LinkList: React.FC = () => {
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          width: "100%",
          maxWidth: "400px",
          margin: "0 auto",
        }}
      >
        {links.map((link) => (
          <a
            key={link.command}
            href={link.url}
            className="pixel-btn"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textAlign: "left",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              textDecoration: "none",
            }}
          >
            <span className="command-label">
              <svg
                className="command-icon"
                viewBox="0 0 16 16"
                fill="currentColor"
                fillRule="evenodd"
                shapeRendering="crispEdges"
                aria-hidden="true"
              >
                <path d={link.iconPath} />
              </svg>
              {link.command}
            </span>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                lineHeight: "1.2",
              }}
            >
              <span className="link-account">@{link.account}</span>
              <span className="link-service">&lt;{link.service}&gt;</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default LinkList;
