export const validate = (value) => {
  var newError;

  if (value == 0) {
    newError = "Can't be zero!"
  } else if (isNaN(value)) {
    newError = 'Must be a number!'
  } else {
    newError = ''
  }

  return newError;
};
