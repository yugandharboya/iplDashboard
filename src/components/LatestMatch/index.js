import './index.css'
import {Component} from 'react'

class LatestMatch extends Component {
  render() {
    const {latestMatchDetailsObject} = this.props

    const {
      result,
      manOfTheMatch,
      date,
      venue,
      competingTeam,
      competingTeamLogo,
      firstInnings,
      secondInnings,
      umpires,
    } = latestMatchDetailsObject

    return (
      <div className="match-details">
        <div className="left-container">
          <p>{competingTeam}</p>
          <p>{date}</p>
          <p>{venue}</p>
          <p>{result}</p>
        </div>

        <img
          src={competingTeamLogo}
          className="logo"
          alt={`latest match ${competingTeam}`}
        />

        <div className="right-container">
          <p>First Innings</p>
          <p>{firstInnings}</p>
          <p>Second Innings</p>
          <p>{secondInnings}</p>
          <p>Umpires</p>
          <p>{umpires}</p>
          <p>Man Of The Match</p>
          <p>{manOfTheMatch}</p>
        </div>
      </div>
    )
  }
}

export default LatestMatch
