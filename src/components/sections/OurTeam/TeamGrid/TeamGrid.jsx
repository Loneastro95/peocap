import Card from "../../../ui/Card/Card";
import Icon from "../../../ui/Icon/Icon";
import mphoHeadshot from "../../../../assets/images/mpho-tsheole-headshot.png";
import lindaniHeadshot from "../../../../assets/images/lindani-sigxashe-headshot.png";
import "../../../../styles/sections/our-team/team-grid.css";

const TEAM = [
  {
    name: "Mpho Tsheole, MBA",
    role: "Chief Executive Officer",
    photo: mphoHeadshot,
    linkedin: "https://www.linkedin.com/in/mpho-tsheole-mba-05660525/",
  },
  {
    name: "Lindani Sigxashe",
    role: "Chief Investment Officer",
    photo: lindaniHeadshot,
    linkedin: "https://www.linkedin.com/in/lindani-sigxashe-87698943/",
  },
];

function TeamGrid() {
  return (
    <div className="grid grid--2 team-grid">
      {TEAM.map((member) => (
        <Card key={member.name} className="team-card">
          <div className="round-photo team-photo">
            <img src={member.photo} alt={member.name} width="600" height="600" />
          </div>
          <h2>{member.name}</h2>
          <p className="team-role">{member.role}</p>
          <a
            className="team-social"
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
          >
            <Icon name="linkedin" size={18} />
          </a>
        </Card>
      ))}
    </div>
  );
}

export default TeamGrid;
