import React, {useState, useEffect} from 'react'

const useForm = (InitialFieldValues, validate, setCurrentId) => {
    const [values , setValues] = useState(InitialFieldValues);
    const [errors, setErrors] = useState({});

    const handleInputChange = e => {
        const { name, value } = e.target
        const fieldValue = { [name]: value }
        setValues({
            ...values,
            ...fieldValue
        });
        validate(fieldValue);
    }

    const resetForm = () => {
        setValues({
            ...InitialFieldValues
        });
        setErrors({});
        setCurrentId(0);
    }

  return {
    values,
    setValues, 
    errors,
    setErrors,
    handleInputChange,
    resetForm
  }
}

export default useForm