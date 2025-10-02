import ParsedAudienceList from '../ParsedAudienceList';

export default function ParsedAudienceListExample() {
  const mockAudience = [
    {
      id: "1",
      username: "ivan_petrov",
      firstName: "Ivan",
      lastName: "Petrov",
      likesCount: 45,
      commentsCount: 12
    },
    {
      id: "2",
      username: "anna_smith",
      firstName: "Anna",
      lastName: "Smith",
      likesCount: 78,
      commentsCount: 23
    },
    {
      id: "3",
      username: "sergey_k",
      firstName: "Sergey",
      lastName: "Kuznetsov",
      likesCount: 34,
      commentsCount: 8
    }
  ];

  return (
    <div className="p-6 max-w-2xl">
      <ParsedAudienceList audience={mockAudience} />
    </div>
  );
}
