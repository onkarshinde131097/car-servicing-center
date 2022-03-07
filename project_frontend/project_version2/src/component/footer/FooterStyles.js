import styled from 'styled-components';

export const Box = styled.div`
padding: 2% 2%;
background: darkgray;
position: absolute;
bottom: -100%;
width: 89rem;


@media (max-width: 1200px) {
	padding: 10px 20px;
}
`;

export const Container = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: center;
	max-width: 100%;
	margin: 0 auto;

@media (max-width: 1200px) {
	padding: 70px 50px;
}
`

export const Column = styled.div`
display: flex;
flex-direction: column;
text-align: center;
margin-left: 0;
`;

export const Row = styled.div`
display: grid;
grid-template-columns: repeat(auto-fill,
						minmax(240px, 2fr));
grid-gap: 15px;

@media (max-width: 1000px) {
	grid-template-columns: repeat(auto-fill,
						minmax(200px, 1fr));
}
`;

export const FooterLink = styled.a`
color: #fff;
margin-bottom: 15px;
font-size: 18px;
text-decoration: none;

&:hover {
	color: rgb(10, 221, 42);
	transition: 300ms ease-in;
	font-size: 20px;
	background : rgba(0, 0, 0, 0.2);
	background-padding : 5px;
	margin-left: 50px;
    margin-right: 50px;
}
`;

export const Heading = styled.p`
font-size: 25px;
color: green;
margin-bottom: 20px;
font-weight: bold;
	font-family: 'Dancing Script', cursive;
	font-family: 'Josefin Sans', sans-serif;
`;
