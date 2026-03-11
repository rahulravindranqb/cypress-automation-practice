import blazeDemo from '../../PageObject/blazeDemo';


describe('Purchase Page', () => {

    it('Test 4', () => {

        blazeDemo.visit();
        blazeDemo.selectCities();
        blazeDemo.chooseFlights();
        blazeDemo.verifyElements();

    });
});