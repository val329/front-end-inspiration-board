import { useState } from 'react';

const kDefaultFormState = {
  title: '',
  owner: '',
};

const NewBoardForm = ({ onNewBoard }) => {
  const [formData, setFormData] = useState(kDefaultFormState);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((formData) => {
      return {
        ...formData,
        [name]: value,
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onNewBoard(formData);
    setFormData(kDefaultFormState);
    console.log('new form created');
  };

  const makeControlledInput = (inputTitle) => {
    return (
      <input
        type="text"
        id={inputTitle}
        name={inputTitle}
        value={formData[inputTitle]}
        placeholder={inputTitle}
        onChange={handleChange}
      />
    );
  };

  return (
    <form
      className="create-board-form guide-target"
      onSubmit={handleSubmit}
      onChange={handleChange}
    >
      <label htmlFor={`title`}>
        <span className="sr-only">Board title</span>
        {makeControlledInput('title')}
      </label>
      <label htmlFor={`owner`}>
        <span className="sr-only">Board owner</span>
        {makeControlledInput('owner')}
      </label>
      <button className="small-action" type="submit">
        Create
      </button>
    </form>
  );
};

export default NewBoardForm;
