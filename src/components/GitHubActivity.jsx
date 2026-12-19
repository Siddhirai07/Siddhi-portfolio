import { useEffect, useMemo, useState } from "react";
import { FaArrowRight, FaGithub } from "react-icons/fa";

const EMPTY_PROFILE = {
  login: "Siddhirai07",
  avatar_url: "",
};

async function fetchGitHubJson(url) {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) {
    throw new Error(`GitHub API request failed (${response.status}): ${url}`);
  }
  return response.json();
}

function makeCalendar(events) {
  const counts = new Map();
  events.forEach((event) => {
    if (!event.created_at) return;
    const date = event.created_at.slice(0, 10);
    counts.set(date, (counts.get(date) ?? 0) + 1);
  });

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - 363);

  return Array.from({ length: 364 }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const key = date.toISOString().slice(0, 10);
    const count = counts.get(key) ?? 0;
    return {
      date: key,
      count,
      level: count === 0 ? 0 : count < 2 ? 1 : count < 4 ? 2 : count < 7 ? 3 : 4,
    };
  });
}

function GitHubActivity({ github }) {
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [repositories, setRepositories] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let active = true;
    const username = "Siddhirai07";
    const endpoints = [
      fetchGitHubJson(`https://api.github.com/users/${username}`),
      fetchGitHubJson(`https://api.github.com/users/${username}/repos?sort=updated&per_page=3`),
      fetchGitHubJson(`https://api.github.com/users/${username}/events?per_page=100`),
    ];

    Promise.allSettled(endpoints).then((results) => {
      if (!active) return;
      const [profileResult, repositoryResult, eventResult] = results;
      let failedRequests = 0;
      if (profileResult.status === "fulfilled") setProfile(profileResult.value);
      else {
        failedRequests += 1;
        console.warn("Could not load the GitHub profile.", profileResult.reason);
      }
      if (repositoryResult.status === "fulfilled") setRepositories(repositoryResult.value);
      else {
        failedRequests += 1;
        console.warn("Could not load public GitHub repositories.", repositoryResult.reason);
      }
      if (eventResult.status === "fulfilled") setEvents(eventResult.value);
      else {
        failedRequests += 1;
        console.warn("Could not load recent GitHub activity.", eventResult.reason);
      }
      if (failedRequests === endpoints.length) {
        console.warn("GitHub activity is showing its static fallback content.");
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const calendar = useMemo(() => makeCalendar(events), [events]);
  const visibleRepositories = repositories
    .filter((repository) => repository.name.trim().toLowerCase() !== "hindsight")
    .slice(0, 3);
  const fallbackRepositories = repositories.length === 0;

  return (
    <section className="github-section section" aria-labelledby="github-heading">
      <div className="github-card reveal">
        <div className="github-intro">
          <div className="github-card-heading">
            <div className="github-avatar">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="Siddhi Rai's GitHub avatar" loading="lazy" />
              ) : (
                <span aria-hidden="true">SR</span>
              )}
            </div>
            <div>
              <p className="eyebrow">BUILDING IN PUBLIC.</p>
              <h2 id="github-heading">A little more about my <span>GitHub.</span></h2>
            </div>
          </div>
          <a className="github-profile-link" href={github} target="_blank" rel="noreferrer">
            Visit GitHub <FaArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="activity-panel">
          <div className="activity-heading">
            <h3>Recent public activity</h3>
            <span>Last 12 months</span>
          </div>
          <div className="heatmap-scroll">
            <div
              className="contribution-grid"
              role="img"
              aria-label="Contribution heatmap based on recent public GitHub events"
            >
              {calendar.map((day) => (
                <span
                  className={`contribution-day level-${day.level}`}
                  key={day.date}
                  title={`${day.count} public event${day.count === 1 ? "" : "s"} on ${day.date}`}
                />
              ))}
            </div>
          </div>
          <div className="heatmap-legend" aria-hidden="true">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => <i className={`level-${level}`} key={level} />)}
            <span>More</span>
          </div>
          <p className="activity-note">
            Activity shown is based on recent public GitHub events.
          </p>
        </div>

        <div className="repository-panel">
          <div className="activity-heading">
            <h3>Public repositories</h3>
            <FaGithub aria-hidden="true" />
          </div>
          {fallbackRepositories ? (
            <p className="repository-fallback">Public repositories will appear here when GitHub is available.</p>
          ) : (
            <ul className="repository-list">
              {visibleRepositories.map((repository) => (
                <li key={repository.id}>
                  <a href={repository.html_url} target="_blank" rel="noreferrer">
                    <span className="repository-name">{repository.name}</span>
                    <span className="repository-meta">
                      <i className="language-dot" />
                      {repository.language ?? "Code"}
                      <span>{repository.updated_at ? new Date(repository.updated_at).toLocaleDateString() : "Updated"}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default GitHubActivity;
