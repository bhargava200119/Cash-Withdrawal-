import {Component} from 'react'
import DenominationItem from '../DenominationItem'
import './index.css'

class CashWithdrawal extends Component {
  state = {
    balance: 2000,
  }

  onWithdraw = value => {
    this.setState(prevState => ({
      balance: prevState.balance - value,
    }))
  }

  render() {
    const {balance} = this.state
    const {denominationsList} = this.props

    return (
      <div className="app-container">
        <div className="withdrawal-card">
          <div className="user-details">
            <div className="profile">
              <p className="profile-icon">S</p>
            </div>
            <h1 className="username">Sarah Williams</h1>
          </div>
          <div className="balance-section">
            <p className="balance-label">Your Balance</p>
            <div className="balance-value-container">
              <p className="balance-value">{balance}</p>
              <p className="currency">In Rupees</p>
            </div>
          </div>
          <div className="withdraw-section">
            <p className="withdraw-title">Withdraw</p>
            <p className="choose-sum">CHOOSE SUM (IN RUPEES)</p>
            <ul className="denominations-list">
              {denominationsList.map(eachItem => (
                <DenominationItem
                  key={eachItem.id}
                  denomination={eachItem}
                  onWithdraw={this.onWithdraw}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default CashWithdrawal
