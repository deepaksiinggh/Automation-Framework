const loginData = [
    {
        testName: 'Valid login',
        username: 'standard_user',
        password: 'secret_sauce',
        expectedResult: 'success'
    },

    {
        testName: 'Invalid username',
        username: 'invalid_user',
        password: 'secret_sauce',
        expectedResult: 'failure'
    },

    {
        testName: 'Invalid password',
        username: 'standard_user',
        password: 'wrong_password',
        expectedResult: 'failure'
    },

    {
        testName: 'Empty username',
        username: '',
        password: 'secret_sauce',
        expectedResult: 'failure'
    },

    {
        testName: 'Empty password',
        username: 'standard_user',
        password: '',
        expectedResult: 'failure'
    }
];

module.exports = loginData;