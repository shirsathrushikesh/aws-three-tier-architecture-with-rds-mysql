
    import React, {Component} from 'react';
    import architecture from '../../assets/3TierArch.png'

    class Home extends Component {
        render () {
        return (
            <div>
            <h1 style={{color:"white"}}>AWS 3-TIER WEB APP DEMO</h1>
<img
    src={architecture}
    alt="3-Tier Web Application Architecture"
    style={{
        width: "100%",
        maxWidth: "1000px",
        height: "auto",
        display: "block",
        margin: "0 auto"
    }}
/>          </div>
        );
      }
    }

    export default Home;