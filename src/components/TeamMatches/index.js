import './index.css'
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import MatchCard from '../MatchCard'
import LatestMatch from '../LatestMatch'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetailsObject: {},
    recentMatchesArrayOfObjects: [],
    loading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const jsonData = await response.json()

    const updatedRecentMatches = jsonData.recent_matches.map(each => ({
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      id: each.id,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }))

    const latest = jsonData.latest_match_details

    const updatedLatestMatchDetails = {
      umpires: latest.umpires,
      result: latest.result,
      manOfTheMatch: latest.man_of_the_match,
      id: latest.id,
      date: latest.date,
      venue: latest.venue,
      competingTeam: latest.competing_team,
      competingTeamLogo: latest.competing_team_logo,
      firstInnings: latest.first_innings,
      secondInnings: latest.second_innings,
      matchStatus: latest.match_status,
    }

    this.setState({
      teamBannerUrl: jsonData.team_banner_url,
      latestMatchDetailsObject: updatedLatestMatchDetails,
      recentMatchesArrayOfObjects: updatedRecentMatches,
      loading: false,
    })
  }

  render() {
    const {
      loading,
      teamBannerUrl,
      latestMatchDetailsObject,
      recentMatchesArrayOfObjects,
    } = this.state

    if (loading) {
      return (
        <div className="loader-container" data-testid="loader">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      )
    }

    return (
      <div className="team-matches-bg-container">
        <div className="team-matches-main-container">
          <img
            src={teamBannerUrl}
            className="team-Banner-Url"
            alt="team banner"
          />

          <h1 className="latest-matches-heading">Latest Matches</h1>

          <LatestMatch latestMatchDetailsObject={latestMatchDetailsObject} />

          <ul className="team-matches">
            {recentMatchesArrayOfObjects.map(each => (
              <MatchCard each={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default TeamMatches
