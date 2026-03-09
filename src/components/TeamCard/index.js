import './index.css'
import {Component} from 'react'
import {Link} from 'react-router-dom'

class TeamCard extends Component {
  render() {
    const {eachTeam} = this.props
    const {id, name, teamImageUrl} = eachTeam

    return (
      <Link to={`/team-matches/${id}`}>
        <li className="team-card">
          <img src={teamImageUrl} className="team-image-url" alt={name} />
          <p className="team-name">{name}</p>
        </li>
      </Link>
    )
  }
}

export default TeamCard
