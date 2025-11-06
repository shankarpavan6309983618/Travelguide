import {Component} from 'react'
import Loader from 'react-loader-spinner'
import './index.css'

class TravelGuide extends Component {
  state = {packagesList: [], isLoading: true}

  componentDidMount() {
    this.getPackages()
  }

  getPackages = async () => {
    const apiUrl = 'https://apis.ccbp.in/tg/packages'
    const response = await fetch(apiUrl)
    if (response.ok) {
      const data = await response.json()
      const updatedData = data.packages.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
        description: each.description,
      }))
      this.setState({packagesList: updatedData, isLoading: false})
    }
  }

  renderPackages = () => {
    const {packagesList} = this.state
    return (
      <ul className="packages-list">
        {packagesList.map(pkg => (
          <li key={pkg.id} className="package-card">
            <img src={pkg.imageUrl} alt={pkg.name} className="package-image" />
            <div className="package-info">
              <h1 className="package-name">{pkg.name}</h1>
              <p className="package-description">{pkg.description}</p>
            </div>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div className="app-container">
        <div className="heading-container">
          <h1 className="main-heading">Travel Guide</h1>
        </div>
        {isLoading ? (
          <div data-testid="loader" className="loader-container">
            <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
          </div>
        ) : (
          this.renderPackages()
        )}
      </div>
    )
  }
}

export default TravelGuide
