import './index.css'
import {Component} from 'react'

class MatchCard extends Component {
  render() {
    const {each} = this.props
    const {result, competingTeam, competingTeamLogo, matchStatus} = each

    return (
      <li className="match-card">
        <img
          src={competingTeamLogo}
          className="logo"
          alt={`competing team ${competingTeam}`}
        />
        <p>{competingTeam}</p>
        <p>{result}</p>
        <p>{matchStatus}</p>
      </li>
    )
  }
}

export default MatchCard
