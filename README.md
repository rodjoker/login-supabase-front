# Crear el proyecto 
npx create-next-app@latest --ts --use-npm supabase-nextjs

##  instale la biblioteca cliente de Supabase: supabase-js
npm install @supabase/supabase-js

## Instalar el paquete para Next.js.
npm install @supabase/ssr

## Save the environment variables in a .env.local
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY

## Install the package for Next.js.
npm install @supabase/ssr

## Create a client.ts and a server.ts with the following functionalities for client-side Supabase and server-side Supabase, respectively.

## Next.js middleware
Since Server Components can't write cookies, you need middleware to refresh expired Auth tokens and store them.

### Create a middleware.ts file at the project root and another one within the utils/supabase folder. The utils/supabase file contains the logic for updating the session. This is used by the middleware.ts file, which is a Next.js convention

### Explicación
middleware.ts (en la raíz del proyecto): Este es el archivo que Next.js busca por convención para ejecutar la lógica de middleware. Es el punto de entrada principal para interceptar y modificar las solicitudes antes de que se complete una ruta. Desde aquí, importarás y usarás la lógica de Supabase.

src/utils/supabase/middleware.ts: Este archivo contiene la lógica específica para gestionar la sesión de Supabase, como actualizar tokens o refrescar la sesión del usuario. Separar esta lógica en un archivo de utilidad ayuda a mantener el código limpio y organizado, siguiendo el principio de la "separación de preocupaciones". El archivo principal middleware.ts simplemente llama a la función de este archivo de utilidad para realizar la acción necesaria.

## Set up a login page
Login and signup form
Create a login/signup page for your application

## create the login/signup actions to hook up the form to the function. Which does the following:

Retrieve the user's information.
Send that information to Supabase as a signup request, which in turns sends a confirmation email.
Handle any error that arises.

## Create the action.ts file in the app/login folder, which contains the login and signup functions and the error/page.tsx file, which displays an error message if the login or signup fails

## Email template#
Before proceeding, change the email template to support support a server-side authentication flow that sends a token hash:

Go to the Auth templates page in your dashboard.
Select the Confirm signup template.
Change {{ .ConfirmationURL }} to {{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email.

## Confirmation endpoint#
As you are working in a server-side rendering (SSR) environment, you need to create a server endpoint responsible for exchanging the token_hash for a session.

The code performs the following steps:

Retrieves the code sent back from the Supabase Auth server using the token_hash query parameter.
Exchanges this code for a session, which you store in your chosen storage mechanism (in this case, cookies).
Finally, redirects the user to the account page.

## Account page#
After a user signs in, allow them to edit their profile details and manage their account.

Create a new component for that called AccountForm within the app/account folder.

## Sign out#
Create a route handler to handle the sign out from the server side, making sure to check if the user is logged in first.

