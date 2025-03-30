/* eslint-disable react/prop-types */
const FormThree = ({ formData, setFormData }) => {
  return (
    <div>
      <h2>Step 3: Address Information</h2>
      <input 
        type="text"
        placeholder="Address"
        value={formData.address || ''}
        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
      />
      {/* <button onClick={prevStep}>Back</button>
      <button onClick={() => alert('Form Submitted!')}>Submit</button> */}
    </div>
  );
};

export default FormThree;