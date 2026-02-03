function PersonalInformation ({
  firstName,
  lastName,
  middleName,
  address,
  birthdate,
}) {
  return (
    <div>
      <h2>Personal Information</h2>
      <p><strong>First Name:</strong> {firstName}</p>
      Jessica
      <p><strong>Middle Name:</strong> {middleName}</p>
      Pagilagan
      <p><strong>Last Name:</strong> {lastName}</p>
      Cortuna
      <p><strong>Address:</strong> {address}</p>
      Talabaan, Mamburao Occidental Mindoro
      <p><strong>Birthdate:</strong> {birthdate}</p>
      Octotber 30, 2002
    </div>
  );
};

export default PersonalInformation;
