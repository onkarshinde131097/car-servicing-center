// function createResult(error, data) {
//     const result = {}
//     if (error) {
//       // if there is any error
//       result['status'] = 'error'
//       // result.status = 'error'
  
//       result['error'] = error
//       // result.error = error
//     } else {
//       // there is no error (success)
//       result['status'] = 'success'
//       result['data'] = data
//     }
  
//     return result
//   }
  
//   module.exports = {
//     createResult,
//   }

function createSuccess(data) {
  return {
    status: 'success',
    data,
  }
}

function createError(error) {
  return {
    status: 'error',
    error,
  }
}

function createResult(error, data) {
  return error ? createError(error) : createSuccess(data)
}

module.exports = {
  createSuccess,
  createError,
  createResult,
}