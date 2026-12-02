// English articles of alfredobarron.com. Each one carries the same `clave` as
// its Spanish version in articulos-es.js; construir.js uses it to pair them
// (hreflang and the language switch). Its address is /en/articles/<slug>/.
// Same blocks and rules as in Spanish: only public, verifiable facts. The
// list keeps the same order as the Spanish one (newest first).

const { SERVICIOS, PROYECTOS } = require('./datos-en')

const liga = (ruta, texto) => `<a href="${ruta}">${texto}</a>`

const articulos = [
    {
        clave: 'como-publicar-una-app-en-app-store-y-google-play',
        slug: 'how-to-publish-an-app-on-the-app-store-and-google-play',
        fecha: '2026-12-02',
        titulo: 'How to publish an app on the App Store and Google Play | Alfredo Barrón',
        descripcion: 'The steps to publish an app in both stores, what the accounts cost, how long review takes and why apps get rejected, with real cases.',
        og: 'articulo-como-publicar-una-app-en',
        h1: 'How to publish an app on the App Store and Google Play: steps, timing and costs',
        respuesta: 'To publish an app you need a developer account in each store (Apple charges 99 dollars a year and Google 25 dollars once), a listing with copy, screenshots and a privacy policy, and to pass a review. Google usually approves in one to six days; Apple, the first time, can take several weeks if it asks for information. Plan on a month between the first submission and having both apps live.',
        mensaje: 'Hi Alfredo, I read your article on how to publish an app and I would like to talk about mine.',
        cuerpo: [
            ['h2', 'Before you start: the accounts'],
            ['p', 'Each store asks for its own developer account, and it is the account, not the developer, that owns the app in front of your users. The most important part of this article is right here: <strong>open the accounts in your company\'s name</strong>, not in the name of whoever builds the app. If you change vendors tomorrow, the app and its reviews stay with you.'],
            ['tabla', {
                cabeza: ['', 'App Store (Apple)', 'Google Play'],
                filas: [
                    ['Account cost', '99 dollars a year', '25 dollars, one-time'],
                    ['Company account', 'Requires the company\'s D-U-N-S number', 'Requires the company\'s D-U-N-S number'],
                    ['If you stop paying', 'The app is removed from the store', 'Does not apply'],
                    ['Before publishing', 'Testing with TestFlight (optional)', 'New personal accounts must run a closed test: 12 people for 14 days'],
                ],
            }],
            ['p', 'The D-U-N-S is a free number that identifies the company; getting one can take a week or two, so it pays to request it when development starts, not at the end.'],

            ['h2', 'The steps to publish'],
            ['ol', [
                '<strong>Build the store version.</strong> With React Native and Expo, both apps come from the same code and are built and submitted with one command. The app identifier (for example, mx.privada.clients) cannot be changed later without creating a new listing and losing the downloads and reviews: decide it well from the start.',
                '<strong>Prepare the listing.</strong> Name, description, icon, screenshots in the sizes each store asks for and, on Google Play, a feature graphic. The name has to be available: «Presente», an app from my product for schools, already existed on the App Store, so the listing became «Presente Familias».',
                '<strong>Declare what data the app uses.</strong> Both stores ask for a privacy questionnaire («App Privacy» at Apple, «Data safety» at Google) and a link to a privacy policy. What you declare must match what the app really does, including the libraries you added.',
                '<strong>Give the reviewer access.</strong> If the app requires signing in, both stores demand a working test account with sample data.',
                '<strong>Answer the age rating</strong> and the target audience questions.',
                '<strong>Submit for review and publish.</strong> Once approved, you can release it right away or schedule it for a date.',
            ]],

            ['h2', 'How long review takes'],
            ['p', 'These are real times from my own apps, from submission to approval:'],
            ['tabla', {
                cabeza: ['', 'Google Play', 'App Store'],
                filas: [
                    ['Privada, August 2026', '2 to 6 days', '19 days, with a request for information in between'],
                    ['Presente, November 2026', 'The same day', 'Apple asked for more information the next day'],
                ],
            }],
            ['p', 'Apple reviews most apps in a day or two, but the first version of a new app is the one that gets the most questions. Every time they ask for something, the clock starts again when you reply. That is why it is better not to announce a launch date until you have both approvals.'],

            ['h2', 'Why apps get rejected'],
            ['p', 'It is rarely the app itself. In my projects, every rejection was about the information that goes with the submission:'],
            ['ul', [
                '<strong>Missing contact details.</strong> Apple stopped the review of both Privada apps because the contact block for the reviewer was empty, even though the test account was there. Filling it in is not enough: you have to reply to the message or resubmit, or the review does not move.',
                '<strong>Apple wants to understand the app.</strong> For Presente it asked for a video of the app on a physical iPhone, what it is for and who it is for, how to sign in and which external services it uses. This happens mostly with apps that look built for a single organization.',
                '<strong>A permission the app did not declare.</strong> Google rejected a Privada update because an analytics library added the advertising ID permission, and the listing said it was not used. It was fixed by blocking that permission in the app.',
                '<strong>Sensitive permissions.</strong> Background location, the camera or contacts call for a justification, and sometimes a video. In Tráeme, background tracking of the courier was removed because it was not essential and it made review longer.',
            ]],

            ['h2', 'The test account matters more than it seems'],
            ['p', 'Reviewers do use the app, and not just in the first review. Google\'s reviewer signed in to Privada with the test account and used the access control the way a resident would; in Tráeme, the reviewer signed in every few weeks with an admin account and even rated an order. My recommendations:'],
            ['ul', [
                'An account just for the stores, with minimum permissions and sample data, never a real user\'s or the owner\'s.',
                'A password that does not change: if it expires, the reviewer cannot get in and the app is rejected.',
                'Data that always looks in order. A Privada test account got a charge and fell behind on fees; the reviewer would have seen the app blocked.',
            ]],

            ['h2', 'After publishing'],
            ['p', 'A published app does not stand still. There are two ways to update it:'],
            ['ul', [
                '<strong>Instant update (OTA).</strong> If the change is only screens or logic, with Expo it goes out in minutes, without review, and reaches users the next time they open the app.',
                '<strong>New version in the store.</strong> If permissions, the icon, native libraries or the Expo version change, you need a new build and another review.',
            ]],
            ['p', 'On top of that, the stores change their rules every year: new minimum OS versions, new questionnaires, new image sizes. Maintaining an app includes checking the listing now and then, not just the code.'],
            ['p', `If you are about to publish your first app or one got stuck in review, I can help you with the whole process. It is part of what I do in ${liga(SERVICIOS.apps, 'mobile app development')}.`],
        ],
        preguntas: [
            ['How much does it cost to publish an app in both stores?', 'The accounts cost 99 dollars a year at Apple and 25 dollars once at Google. Publishing has no other cost; the stores only take a commission if the app sells digital content inside it.'],
            ['Can I publish the app under my developer\'s account?', 'You can, but it is not a good idea: the app belongs to whoever owns the account, and moving it to another account is a process that is not always possible. Open the accounts in your company\'s name and give your developer access.'],
            ['What happens if Apple or Google rejects my app?', 'They tell you the reason and the rule that applies. It is almost always solved by replying with the information they ask for or fixing the listing, and resubmitting. There is no limit on submissions.'],
        ],
        casos: ['privadaApp', 'traemeApp'],
        cierre: 'Tell me where your app stands',
    },
    {
        clave: 'software-a-la-medida-o-comercial',
        slug: 'custom-vs-off-the-shelf-software',
        fecha: '2026-11-19',
        titulo: 'Custom vs. off-the-shelf software: how to decide | Alfredo Barrón',
        descripcion: 'When it makes sense to buy a ready-made program and when to have your own built: the signs, a side-by-side table and five questions to decide.',
        og: 'articulo-software-a-la-medida-o-comercial-en',
        h1: 'Custom software or off-the-shelf software: how to decide',
        respuesta: 'Off-the-shelf software makes sense when your process is the same as in many other companies, like accounting or payroll. Custom software makes sense when the process is unique to your business, no program handles it well and what you pay today in licenses or manual work already outweighs building it.',
        mensaje: 'Hi Alfredo, I read your article on custom vs. off-the-shelf software and I would like to talk about my case.',
        cuerpo: [
            ['h2', 'What each one is'],
            ['p', '<strong>Off-the-shelf software</strong> is a program that already exists and is sold the same way to everyone: you pay for a license or a monthly fee, set it up and start using it. <strong>Custom software</strong> is built for a single company, based on how it works, and the company owns the code.'],
            ['p', 'Neither is better on its own. The useful question is not which one is better, but how similar your process is to everyone else\'s.'],

            ['h2', 'When off-the-shelf makes sense'],
            ['p', 'If thousands of companies do the same thing you do, the same way, someone already built a good program for it and maintains it with the money of all their customers. It is hard to compete with that with your own build. It makes sense when:'],
            ['ul', [
                'The process is standard or set by law: accounting, payroll, invoicing.',
                'You need it working this week, not in a few months.',
                'Your team is small and the per-user cost is still low.',
                'You can adjust the way you work to the program without losing anything important.',
            ]],
            ['p', `I sell one myself. ${liga(PROYECTOS.privada, 'Privada')} is software for gated communities: access control, fees and announcements. If you manage a gated community, having a system built from scratch rarely makes sense, because the problem is the same in all of them and it is already solved.`],

            ['h2', 'When custom makes sense'],
            ['p', 'A system of your own is justified when the process is part of what sets you apart, or when no program covers it without forcing it. The most common signs:'],
            ['ul', [
                'Operations live in Excel sheets that only one person understands.',
                'Your team enters the same data in two or three places.',
                'You pay per-user licenses for a program you only use a small part of.',
                'You need several systems to talk to each other and none of them allow it.',
                'You already tried two or three programs and in all of them you ended up working «around» them.',
            ]],
            ['p', `An example: ${liga(PROYECTOS.autovision, 'Auto Vision')} brings together many used auto parts stores. Every part is unique, has photos, the car it fits and its spot in the warehouse, and it is also listed on MercadoLibre, the largest online marketplace in Latin America. No off-the-shelf inventory program does that combination, so one was built.`],

            ['h2', 'The differences, side by side'],
            ['tabla', {
                cabeza: ['', 'Off-the-shelf', 'Custom'],
                filas: [
                    ['To get started', 'Days', 'Two to four months for a first version'],
                    ['Upfront cost', 'Low', 'High: you pay for the build'],
                    ['Cost over time', 'Monthly fee per user, which grows as you grow', 'Maintenance and servers; it does not depend on the number of users'],
                    ['Fits the way you work', 'As far as the program allows', 'It is built on your process'],
                    ['Connection to other systems', 'Whatever the vendor offers', 'Whatever you need'],
                    ['The code and the data', 'The data is yours; the program, the vendor\'s', 'Both are yours'],
                    ['If the vendor changes or shuts down', 'You have to migrate', 'Another team can pick up the code'],
                ],
            }],

            ['h2', 'Five questions to decide'],
            ['ol', [
                '<strong>Is my process the same as my competitors\'?</strong> If the answer is yes, look for an off-the-shelf program first.',
                '<strong>How much would I have to change the way I work?</strong> If it is little, adapt. If what you would have to change is exactly what gives you an edge, don\'t.',
                '<strong>How much do I pay today in licenses and hours of manual work?</strong> Add it up over three years: that is the figure a custom build is compared against.',
                '<strong>What other systems does it have to connect to?</strong> Many decisions are settled here: off-the-shelf software fails at the connection, not at the feature.',
                '<strong>Who is going to maintain it?</strong> A system of your own needs someone responsible after launch. Ask before you sign.',
            ]],

            ['h2', 'The option almost nobody considers'],
            ['p', 'You do not have to pick just one. Often the best choice is to use off-the-shelf software for the standard parts and build only the missing piece: the one that connects two systems, the dashboard that brings the information together or the app your people use in the field. It costs less than a full system and solves exactly what hurts.'],

            ['h2', 'Two common mistakes'],
            ['p', '<strong>Having someone build what already exists.</strong> A custom invoicing or payroll system costs a lot and will always lag behind tax changes.'],
            ['p', '<strong>Spending years adapting the company to the program.</strong> When there are more Excel sheets around the system than work inside it, the program is no longer serving you.'],
            ['p', `If you are not sure which side you are on, one call settles it. And if an off-the-shelf program already does what you need, I will tell you: it is part of what I check before quoting ${liga(SERVICIOS.software, 'custom software')}.`],
        ],
        preguntas: [
            ['Which is cheaper, custom or off-the-shelf software?', 'At the start, almost always off-the-shelf. Over time it depends on the number of users: the per-user fee grows with your team, while a system of your own costs the same with ten users as with a hundred. That is why it pays to compare the cost over three years and not just the first month.'],
            ['Can I start with off-the-shelf software and switch later?', 'Yes, and it is often the most sensible path. Using an off-the-shelf program for a year or two makes clear what you really need. The important thing is to confirm from the start that you can export your data.'],
            ['Who owns the code of custom software?', 'The company that pays for it, if the contract says so. Ask for it in writing, along with access to the repository and the servers.'],
        ],
        casos: ['autovision', 'privada'],
        cierre: 'Tell me which process you are evaluating',
    },
]

for (const a of articulos) a.ruta = `/en/articles/${a.slug}/`

const indice = {
    ruta: '/en/articles/',
    titulo: 'Articles on software for businesses | Alfredo Barrón',
    descripcion: 'Answers to what business owners ask before hiring a software build: what it costs, when it makes sense and what to ask.',
    h1: 'Articles',
    respuesta: 'Answers to what business owners ask before hiring a software build, with examples from the projects I have built.',
}

module.exports = { articulos, indice }
