import styled from "styled-components";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const Container = styled.div`
  max-width: 900px;
  margin: 40px auto;
  padding: 0 16px;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 24px;
`;

function App() {
  return (
    <Container>
      <Title>Lista de Contatos</Title>
      <ContactForm />
      <ContactList />
    </Container>
  );
}

export default App;