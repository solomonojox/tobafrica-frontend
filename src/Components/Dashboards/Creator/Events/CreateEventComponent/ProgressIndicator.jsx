/* eslint-disable react/prop-types */
const ProgressIndicator = ({ currentStep }) => {
  const stepTitles = ['Event Info', 'Add Tickets'];

  return (
    <div style={{ display: 'flex', marginBottom: '20px', position: 'sticky', top: 60, backgroundColor: '#fff', zIndex: '0'  }}>
      {stepTitles.map((title, index) => (
        <div 
          key={index}
          style={{
            padding: '10.5px 5px',
            fontSize: '14px',
            marginRight: '10px',
            width: '130px',
            backgroundColor: currentStep === index ? 'darkblue' : '#ccc',
            color: currentStep === index ? 'white' : '#333',
            position: 'relative',
            textAlign: 'right'
          }}
        >
          <div style={{
            width: 0,
            height: 0,
            position: 'absolute',
            top: 6,
            right: -35,
            borderBottom: currentStep === index ? '30px solid darkblue': '30px solid #ccc',
            borderRight: '21px solid transparent',
            borderLeft: '21px solid transparent',
            transform: 'rotate(90deg)',
            zIndex: 1,
          }}></div>
          <div style={{
            width: 0,
            height: 0,
            position: 'absolute',
            top: 6,
            right: 95,
            borderBottom: '30px solid #fff',
            borderRight: '21px solid transparent',
            borderLeft: '21px solid transparent',
            transform: 'rotate(90deg)',
          }}></div>
          {title}
        </div>
      ))}
    </div>
  );
};

export default ProgressIndicator;