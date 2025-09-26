import { test } from "../../customFixtures/expertusFixture";
import { AdminLogin } from "../../pages/AdminLogin";
import { FakerData } from "../../utils/fakerUtils";


const fname = FakerData.getFirstName();
const lname = FakerData.getLastName();
const username = FakerData.getUserId();
const val = fname + " " + lname
const zcode = FakerData.getPinCode();
const eMail = FakerData.getEmail();


test(`Learner signup with mandatory field alone`, async ({ learnerLogin }) => {
    await learnerLogin.learnerSignUP("Default", fname, lname, username, zcode, eMail)
    await learnerLogin.clickCreatedAccount();
})

test('Login as a signedup user and handling Terms and conditions popup', async ({ learnerLogin,learnerHome }) => {
    await learnerLogin.basicLogin(username, "Default")
    await learnerHome.termsAndConditionScroll();
})
