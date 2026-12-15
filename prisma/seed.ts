import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import {
  City,
  EventCategory,
  EventStatus,
  PrismaClient,
} from "@/lib/generated/prisma/client";
import bcrypt from "bcryptjs";
import { MOCK_USER_ID } from "@/lib/data/events/repository";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

function getDate(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(10, 0, 0, 0);
  return date;
}

async function main() {
  const passwordHash = await bcrypt.hash("Test123!", 12);

  // CATEGORIES
  await prisma.eventCategory.createMany({
    data: [
      { name: "Technologia" },
      { name: "Biznes" },
      { name: "Edukacja" },
      { name: "Sport" },
      { name: "Kultura" },
      { name: "Networking" },
      { name: "Inne" },
    ],
    skipDuplicates: true,
  });

  // CITIES
  await prisma.city.createMany({
    data: [
      { name: "Warszawa" },
      { name: "Kraków" },
      { name: "Wrocław" },
      { name: "Poznań" },
      { name: "Gdańsk" },
      { name: "Łódź" },
      { name: "Katowice" },
      { name: "Lublin" },
    ],
    skipDuplicates: true,
  });

  // USERS
  await prisma.user.createMany({
    data: [
      {
        email: "adam.kowalski@example.com",
        name: "Adam Kowalski",
        password: passwordHash,
        bio: "Pasjonat technologii i programowania.",
      },
      {
        email: "anna.nowak@example.com",
        name: "Anna Nowak",
        password: passwordHash,
        bio: "Organizuję warsztaty i wydarzenia edukacyjne.",
      },
      {
        email: "piotr.wisniewski@example.com",
        name: "Piotr Wiśniewski",
        password: passwordHash,
        bio: "Interesuję się sportem i rozwojem osobistym.",
      },
      ...Array.from({ length: 20 }, (_, index) => ({
        email: `participant${index + 1}@example.com`,
        name: `Uczestnik ${index + 1}`,
        password: passwordHash,
      })),
    ],
    skipDuplicates: true,
  });

  const adam = await prisma.user.findUniqueOrThrow({
    where: { email: "adam.kowalski@example.com" },
  });

  const anna = await prisma.user.findUniqueOrThrow({
    where: { email: "anna.nowak@example.com" },
  });

  const piotr = await prisma.user.findUniqueOrThrow({
    where: { email: "piotr.wisniewski@example.com" },
  });

  const participants = await prisma.user.findMany({
    where: {
      email: {
        in: Array.from(
          { length: 20 },
          (_, index) => `participant${index + 1}@example.com`,
        ),
      },
    },
    orderBy: { email: "asc" },
  });

  const allParticipants = [anna, piotr, ...participants];

  // DICTIONARIES
  const categories = await prisma.eventCategory.findMany();
  const cities = await prisma.city.findMany();

  function getCategoryId(name: string): string {
    const category = categories.find(
      (item: EventCategory) => item.name === name,
    );

    if (!category) {
      throw new Error(`Category not found: ${name}`);
    }

    return category.id;
  }

  function getCityId(name: string): string {
    const city = cities.find((item: City) => item.name === name);

    if (!city) {
      throw new Error(`City not found: ${name}`);
    }

    return city.id;
  }

  // EVENTS DATA
  const events = [
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Warsztaty React",
      categoryId: getCategoryId("Technologia"),
      cityId: getCityId("Warszawa"),
      date: getDate(7),
      maxPlaces: 10,
      shortDescription:
        "Praktyczne warsztaty z biblioteki React, podczas których nauczysz się tworzyć nowoczesne komponenty, zarządzać stanem aplikacji i wykorzystywać hooki.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Warsztaty React to praktyczne spotkanie skierowane do osób zainteresowanych tworzeniem nowoczesnych aplikacji internetowych.
      Podczas zajęć poznasz najważniejsze mechanizmy biblioteki React i nauczysz się wykorzystywać je w praktyce.
      Wspólnie z prowadzącym zbudujesz aplikację opartą na reużywalnych komponentach.
    </p>

    <h3>Czego się nauczysz?</h3>
    <ul>
      <li>Tworzenia komponentów funkcyjnych i przekazywania właściwości.</li>
      <li>Zarządzania stanem za pomocą useState.</li>
      <li>Obsługi efektów ubocznych i zdarzeń użytkownika.</li>
      <li>Projektowania czytelnej struktury aplikacji.</li>
    </ul>

    <h3>Dla kogo?</h3>
    <p>
      Warsztaty przeznaczone są dla osób posiadających podstawową znajomość JavaScript.
      Wszystkie zagadnienia zostaną przedstawione na praktycznych przykładach.
      <strong>Uczestnicy powinni zabrać własny laptop z zainstalowanym środowiskiem Node.js.</strong>
    </p>
  `,
      imageUrl: "/images/seed/event.webp",
      thumbnailUrl: "/images/seed/event-thumbnail.webp",
      registeredCount: 10,
      waitlistedCount: 5,
    },
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Podstawy TypeScript",
      categoryId: getCategoryId("Technologia"),
      cityId: getCityId("Warszawa"),
      date: getDate(14),
      maxPlaces: 5,
      shortDescription:
        "Poznaj podstawy TypeScript i naucz się tworzyć bezpieczniejszy, bardziej przewidywalny kod. Warsztaty łączą teorię z praktycznymi zadaniami programistycznymi.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      TypeScript rozszerza JavaScript o system statycznego typowania, który pomaga wykrywać błędy jeszcze przed uruchomieniem aplikacji.
      Podczas warsztatów poznasz podstawowe możliwości tego języka.
      Dowiesz się, jak odpowiednio modelować dane i definiować kontrakty pomiędzy elementami aplikacji.
    </p>

    <h3>Zakres warsztatów</h3>
    <ul>
      <li>Podstawowe typy i inferencja typów.</li>
      <li>Interfejsy oraz aliasy typów.</li>
      <li>Funkcje generyczne i typy złożone.</li>
      <li>Zawężanie typów oraz obsługa wartości opcjonalnych.</li>
    </ul>

    <h3>Informacje dla uczestników</h3>
    <p>
      Każde zagadnienie zostanie omówione na przykładach kodu.
      Uczestnicy samodzielnie rozwiążą przygotowane zadania.
      <strong>Do udziału wymagana jest podstawowa znajomość JavaScript.</strong>
    </p>
  `,
      imageUrl: "/images/seed/event.webp",
      thumbnailUrl: "/images/seed/event-thumbnail.webp",
      registeredCount: 5,
      waitlistedCount: 3,
    },
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Spotkanie networkingowe",
      categoryId: getCategoryId("Networking"),
      cityId: getCityId("Kraków"),
      date: getDate(10),
      maxPlaces: 20,
      shortDescription:
        "Poznaj specjalistów z branży IT, wymień się doświadczeniami i nawiąż nowe kontakty zawodowe. Spotkanie odbywa się w swobodnej atmosferze.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Spotkanie networkingowe to okazja do poznania osób związanych z branżą technologiczną.
      Wydarzenie skupia programistów, projektantów, analityków oraz osoby zarządzające projektami.
      Naszym celem jest stworzenie przestrzeni sprzyjającej budowaniu wartościowych relacji zawodowych.
      Spotkanie rozpocznie się od krótkiego przedstawienia uczestników.
    </p>

    <h3>Co na Ciebie czeka?</h3>
    <ul>
      <li>Rozmowy z osobami reprezentującymi różne specjalizacje.</li>
      <li>Wymiana doświadczeń i wiedzy branżowej.</li>
      <li>Dyskusje o aktualnych wyzwaniach zawodowych.</li>
      <li>Możliwość nawiązania przyszłej współpracy.</li>
    </ul>

    <h3>Dla kogo?</h3>
    <p>
      Wydarzenie jest otwarte zarówno dla doświadczonych specjalistów, jak i osób rozpoczynających karierę.
      Nie musisz przygotowywać żadnej prezentacji ani materiałów.
    </p>
  `,
      imageUrl: "/images/seed/event.webp",
      thumbnailUrl: "/images/seed/event-thumbnail.webp",
      registeredCount: 0,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Warsztaty fotograficzne",
      categoryId: getCategoryId("Kultura"),
      cityId: getCityId("Wrocław"),
      date: getDate(21),
      maxPlaces: 5,
      shortDescription:
        "Odkryj podstawy fotografii, naucz się świadomie komponować kadry i wykorzystywać światło. Zdobytą wiedzę zastosujesz podczas praktycznych ćwiczeń.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Warsztaty fotograficzne to propozycja dla osób, które chcą rozwijać swoje umiejętności tworzenia zdjęć.
      Podczas spotkania poznasz podstawowe zasady fotografii i nauczysz się świadomie korzystać z aparatu.
      Prowadzący wyjaśni zależności pomiędzy czasem naświetlania, przysłoną oraz czułością ISO.
      Szczególną uwagę poświęcimy kompozycji obrazu.
    </p>

    <h3>Program warsztatów</h3>
    <ul>
      <li>Podstawowe ustawienia aparatu fotograficznego.</li>
      <li>Zasady kompozycji i budowania kadru.</li>
      <li>Praca ze światłem naturalnym i sztucznym.</li>
      <li>Analiza oraz omówienie wykonanych fotografii.</li>
    </ul>

    <h3>Informacje organizacyjne</h3>
    <p>
      Nie musisz posiadać profesjonalnego sprzętu fotograficznego.
      <strong>Do udziału wystarczy aparat lub smartfon umożliwiający wykonywanie zdjęć.</strong>
    </p>
  `,
      imageUrl: "/images/seed/event.webp",
      thumbnailUrl: "/images/seed/event-thumbnail.webp",
      registeredCount: 5,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Wprowadzenie do jogi",
      categoryId: getCategoryId("Sport"),
      cityId: getCityId("Warszawa"),
      date: getDate(3),
      maxPlaces: 15,
      shortDescription:
        "Rozpocznij swoją przygodę z jogą i poznaj podstawowe pozycje, techniki oddechowe oraz ćwiczenia wspierające mobilność i relaksację.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Wprowadzenie do jogi to spokojne zajęcia przygotowane z myślą o osobach początkujących.
      Podczas spotkania poznasz podstawowe pozycje oraz zasady bezpiecznego wykonywania ćwiczeń.
      Nauczysz się synchronizować ruch z oddechem i świadomie obserwować reakcje swojego ciała.
      Intensywność ćwiczeń będzie dostosowana do możliwości uczestników.
    </p>

    <h3>Przebieg zajęć</h3>
    <ul>
      <li>Delikatna rozgrzewka całego ciała.</li>
      <li>Nauka podstawowych pozycji jogi.</li>
      <li>Ćwiczenia oddechowe i poprawiające mobilność.</li>
      <li>Końcowa sesja relaksacyjna.</li>
    </ul>

    <h3>Jak się przygotować?</h3>
    <p>
      Nie jest wymagane wcześniejsze doświadczenie w praktykowaniu jogi.
      <strong>Zabierz wygodny strój, matę do ćwiczeń oraz butelkę wody.</strong>
    </p>
  `,
      imageUrl: "/images/seed/event.webp",
      thumbnailUrl: "/images/seed/event-thumbnail.webp",
      registeredCount: 4,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Konferencja technologiczna",
      categoryId: getCategoryId("Technologia"),
      cityId: getCityId("Poznań"),
      date: getDate(45),
      maxPlaces: 50,
      shortDescription:
        "Poznaj nowoczesne technologie, trendy w tworzeniu oprogramowania i rozwiązania architektoniczne. Posłuchaj wystąpień specjalistów z branży IT.",
      description: `
    <h3>O konferencji</h3>
    <p>
      Konferencja technologiczna gromadzi osoby zainteresowane rozwojem nowoczesnego oprogramowania.
      Podczas wydarzenia uczestnicy poznają rozwiązania stosowane w komercyjnych projektach informatycznych.
      Zaproszeni prelegenci przedstawią swoje doświadczenia związane z projektowaniem i utrzymywaniem aplikacji.
      Poruszymy również temat jakości kodu oraz skalowalności systemów.
    </p>

    <h3>Tematy konferencji</h3>
    <ul>
      <li>Nowoczesna architektura aplikacji internetowych.</li>
      <li>Rozwiązania chmurowe i automatyzacja procesów.</li>
      <li>Bezpieczeństwo oraz wydajność oprogramowania.</li>
      <li>Wykorzystanie sztucznej inteligencji w pracy programisty.</li>
    </ul>

    <h3>Networking</h3>
    <p>
      Pomiędzy wystąpieniami przewidziano czas na rozmowy z prelegentami i uczestnikami.
      Wydarzenie stanowi okazję do poszerzenia wiedzy oraz nawiązania nowych kontaktów zawodowych.
    </p>
  `,
      imageUrl: "/images/seed/event.webp",
      thumbnailUrl: "/images/seed/event-thumbnail.webp",
      registeredCount: 20,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.PUBLISHED,
      title: "Warsztaty kulinarne",
      categoryId: getCategoryId("Inne"),
      cityId: getCityId("Gdańsk"),
      date: getDate(18),
      maxPlaces: 10,
      shortDescription:
        "Rozwijaj swoje umiejętności kulinarne podczas wspólnego przygotowywania potraw. Poznaj praktyczne techniki gotowania i komponowania smaków.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Warsztaty kulinarne to praktyczne spotkanie dla wszystkich miłośników gotowania.
      Pod okiem prowadzącego uczestnicy przygotują kilka potraw z wykorzystaniem świeżych składników.
      Poznasz techniki, które ułatwiają codzienną pracę w kuchni.
      Nauczysz się również świadomie łączyć smaki i odpowiednio dobierać przyprawy.
    </p>

    <h3>Program warsztatów</h3>
    <ul>
      <li>Przygotowanie składników i organizacja stanowiska pracy.</li>
      <li>Podstawowe techniki krojenia oraz obróbki termicznej.</li>
      <li>Wspólne przygotowywanie przystawek i dań głównych.</li>
      <li>Estetyczne podawanie oraz degustacja potraw.</li>
    </ul>

    <h3>Informacje organizacyjne</h3>
    <p>
      Wszystkie potrzebne składniki oraz wyposażenie zostaną zapewnione na miejscu.
      <strong>Nie jest wymagane wcześniejsze doświadczenie kulinarne.</strong>
    </p>
  `,
      registeredCount: 9,
      waitlistedCount: 0,
    },
    {
      organizerId: piotr.id,
      status: EventStatus.PUBLISHED,
      title: "Warsztaty UX/UI",
      categoryId: getCategoryId("Edukacja"),
      cityId: getCityId("Warszawa"),
      date: getDate(12),
      maxPlaces: 10,
      shortDescription:
        "Naucz się projektować intuicyjne i estetyczne interfejsy użytkownika. Poznaj podstawy UX/UI, prototypowania oraz analizy potrzeb odbiorców.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Warsztaty UX/UI wprowadzają uczestników w świat projektowania produktów cyfrowych.
      Podczas zajęć dowiesz się, czym różni się User Experience od User Interface.
      Poznasz proces projektowania rozpoczynający się od analizy potrzeb użytkowników.
      Wspólnie przygotujemy projekt prostego interfejsu aplikacji internetowej.
    </p>

    <h3>Czego się nauczysz?</h3>
    <ul>
      <li>Identyfikowania potrzeb i problemów użytkowników.</li>
      <li>Tworzenia makiet oraz prototypów w Figmie.</li>
      <li>Stosowania zasad hierarchii wizualnej i typografii.</li>
      <li>Podstaw dostępności cyfrowej oraz użyteczności.</li>
    </ul>

    <h3>Dla kogo?</h3>
    <p>
      Warsztaty skierowane są do początkujących projektantów oraz programistów zainteresowanych tworzeniem lepszych interfejsów.
      <strong>Uczestnicy powinni posiadać laptop oraz bezpłatne konto w Figmie.</strong>
    </p>
  `,
      registeredCount: 3,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.DRAFT,
      title: "Szkolenie z Next.js",
      categoryId: getCategoryId("Technologia"),
      cityId: getCityId("Warszawa"),
      date: getDate(30),
      maxPlaces: 10,
      shortDescription:
        "Naucz się tworzyć nowoczesne aplikacje full-stack w Next.js. Poznaj App Router, Server Components, Server Actions oraz mechanizmy cachowania danych.",
      description: `
    <h3>O szkoleniu</h3>
    <p>
      Szkolenie z Next.js jest skierowane do programistów posiadających doświadczenie w pracy z biblioteką React.
      Podczas zajęć poznasz architekturę aplikacji wykorzystującej App Router.
      Dowiesz się, jak rozdzielać odpowiedzialność pomiędzy komponenty serwerowe i klienckie.
      Zbudujesz aplikację komunikującą się z bazą danych.
    </p>

    <h3>Zakres szkolenia</h3>
    <ul>
      <li>Routing, layouty oraz dynamiczne segmenty adresów URL.</li>
      <li>React Server Components i Client Components.</li>
      <li>Server Actions oraz obsługa formularzy.</li>
      <li>Pobieranie danych, cachowanie i rewalidacja.</li>
    </ul>

    <h3>Wymagania</h3>
    <p>
      Szkolenie zakłada podstawową znajomość React oraz TypeScript.
      <strong>Wszystkie omawiane mechanizmy zostaną wykorzystane podczas budowania praktycznego projektu.</strong>
    </p>
  `,
      registeredCount: 0,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.DRAFT,
      title: "Podstawy Pythona",
      categoryId: getCategoryId("Edukacja"),
      cityId: getCityId("Łódź"),
      date: getDate(35),
      maxPlaces: 15,
      shortDescription:
        "Rozpocznij naukę programowania w Pythonie. Poznaj składnię języka, podstawowe struktury danych i funkcje, rozwiązując praktyczne zadania.",
      description: `
    <h3>O szkoleniu</h3>
    <p>
      Podstawy Pythona to szkolenie przygotowane dla osób rozpoczynających naukę programowania.
      Uczestnicy poznają najważniejsze elementy składni oraz zasady tworzenia czytelnego kodu.
      Prowadzący przedstawi praktyczne zastosowania języka w codziennych zadaniach.
      Każdy etap szkolenia będzie połączony z samodzielnym rozwiązywaniem ćwiczeń.
    </p>

    <h3>Program szkolenia</h3>
    <ul>
      <li>Zmienne, operatory oraz podstawowe typy danych.</li>
      <li>Instrukcje warunkowe i pętle.</li>
      <li>Listy, słowniki, krotki oraz zbiory.</li>
      <li>Definiowanie funkcji i obsługa wyjątków.</li>
    </ul>

    <h3>Informacje dla uczestników</h3>
    <p>
      Nie jest wymagane wcześniejsze doświadczenie w programowaniu.
      <strong>Na zakończenie szkolenia każdy uczestnik stworzy własny prosty program.</strong>
    </p>
  `,
      registeredCount: 0,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.ARCHIVED,
      title: "Maraton programowania",
      categoryId: getCategoryId("Technologia"),
      cityId: getCityId("Katowice"),
      date: getDate(-20),
      maxPlaces: 20,
      shortDescription:
        "Zmierz się z praktycznymi wyzwaniami programistycznymi, pracując w zespole. Rozwijaj umiejętności rozwiązywania problemów i współpracy.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Maraton programowania to wydarzenie łączące kreatywność, technologię i pracę zespołową.
      Uczestnicy zostaną podzieleni na zespoły odpowiedzialne za realizację określonych wyzwań.
      Każda grupa samodzielnie zaplanuje sposób rozwiązania przydzielonego problemu.
      Podczas wydarzenia szczególny nacisk zostanie położony na komunikację oraz jakość przygotowanych rozwiązań.
    </p>

    <h3>Przebieg maratonu</h3>
    <ul>
      <li>Przedstawienie wyzwań i utworzenie zespołów.</li>
      <li>Analiza problemów oraz planowanie rozwiązań.</li>
      <li>Implementacja i testowanie przygotowanego kodu.</li>
      <li>Prezentacja wyników oraz omówienie rozwiązań.</li>
    </ul>

    <h3>Dla kogo?</h3>
    <p>
      W wydarzeniu mogą uczestniczyć programiści o różnym poziomie doświadczenia.
      Najważniejsza jest gotowość do współpracy i poszukiwania skutecznych rozwiązań.
    </p>
  `,
      registeredCount: 12,
      waitlistedCount: 0,
    },
    {
      organizerId: adam.id,
      status: EventStatus.CANCELLED,
      title: "Spotkanie biznesowe",
      categoryId: getCategoryId("Biznes"),
      cityId: getCityId("Lublin"),
      date: getDate(5),
      maxPlaces: 10,
      shortDescription:
        "Spotkaj przedsiębiorców i osoby zainteresowane rozwojem własnego biznesu. Wymień się doświadczeniami, pomysłami oraz nawiąż nowe relacje zawodowe.",
      description: `
    <h3>O wydarzeniu</h3>
    <p>
      Spotkanie biznesowe to przestrzeń do wymiany doświadczeń pomiędzy przedsiębiorcami oraz osobami planującymi rozpoczęcie własnej działalności.
      Podczas wydarzenia poruszymy najważniejsze wyzwania związane z prowadzeniem firmy.
      Uczestnicy będą mogli przedstawić swoje pomysły oraz opowiedzieć o dotychczasowych doświadczeniach.
      Spotkanie będzie miało charakter otwartej dyskusji.
    </p>

    <h3>Tematy spotkania</h3>
    <ul>
      <li>Rozwijanie i weryfikowanie pomysłów biznesowych.</li>
      <li>Budowanie relacji z klientami i partnerami.</li>
      <li>Planowanie rozwoju oraz zarządzanie zasobami.</li>
      <li>Wymiana doświadczeń związanych z przedsiębiorczością.</li>
    </ul>

    <h3>Dla kogo?</h3>
    <p>
      Wydarzenie jest skierowane zarówno do właścicieli firm, jak i przyszłych przedsiębiorców.
      Uczestnicy nie muszą posiadać wcześniejszego doświadczenia w prowadzeniu działalności gospodarczej.
    </p>
  `,
      registeredCount: 4,
      waitlistedCount: 0,
    },
  ];

  // AGENDA DATA
  const agenda = [
    {
      name: "Powitanie uczestników",
      minutes: 15,
      position: 1,
    },
    {
      name: "Wprowadzenie do tematu",
      minutes: 30,
      position: 2,
    },
    {
      name: "Część praktyczna",
      minutes: 60,
      position: 3,
    },
    {
      name: "Przerwa",
      minutes: 15,
      position: 4,
    },
    {
      name: "Podsumowanie i pytania",
      minutes: 30,
      position: 5,
    },
  ];

  const generateAgendaElements = () => {
    return [
      "Powitanie uczestników",
      "Wprowadzenie do tematu",
      "Część praktyczna",
      "Przerwa",
      "Podsumowanie i pytania",
    ].map((element, index) => ({
      name: element,
      position: index + 1,
      minutes: (Math.floor(Math.random() * 9) + 1) * 5,
    }));
  };

  // RESET AND CREATE EVENTS
  await prisma.$transaction(
    async (tx) => {
      await tx.eventRegistration.deleteMany();
      await tx.agendaElement.deleteMany();
      await tx.event.deleteMany();

      let i = 1;
      for (const eventData of events) {
        i++;
        const { registeredCount, waitlistedCount, ...data } = eventData;

        const event = await tx.event.create({
          data,
        });

        // AGENDA
        await tx.agendaElement.createMany({
          data: generateAgendaElements().map((element) => ({
            ...element,
            eventId: event.id,
          })),
        });

        // REGISTRATIONS
        const selectedParticipants = allParticipants
          .filter(
            (user) =>
              user.id !== event.organizerId ||
              (user.id !== MOCK_USER_ID && i % 2 === 0),
          ) //TODO : Delete Mock
          .slice(0, registeredCount + waitlistedCount);

        const registrationStart =
          Math.min(Date.now(), event.date.getTime()) - 86400000;

        if (selectedParticipants.length > 0) {
          await tx.eventRegistration.createMany({
            data: selectedParticipants.map((user, index) => ({
              eventId: event.id,
              userId: user.id,
              isWaitlisted: index >= registeredCount,
              createdAt: new Date(registrationStart + index * 60000),
            })),
          });
        }
      }
    },
    {
      timeout: 60000,
    },
  );

  console.log("Database seeded successfully.");
}

main()
  .catch((error) => {
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
