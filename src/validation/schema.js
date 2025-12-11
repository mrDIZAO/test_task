import * as yup from 'yup';

export default yup.object().shape({
	firstName: yup.string().required('Введіть імʼя'),
	lastName: yup.string().required('Введіть прізвище'),
	company: yup.string().required('Введіть назву компанії'),
	email: yup.string().email('Некоректний email').required('Введіть email'),
	phone: yup.string().required('Введіть телефон'),
	country: yup.string().required('Вкажіть країну'),
	city: yup.string().required('Вкажіть місто'),
	state: yup.string().required('Вкажіть штат'),
	address: yup.string().required('Введіть адресу'),
	zip: yup.string().required('Введіть поштовий індекс'),
	cardNumber: yup.string().required('Введіть номер карти'),
	expDate: yup.string().required('Вкажіть термін дії'),
	cvc: yup.string().required('Вкажіть CVC'),
});
