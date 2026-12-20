# Kinesis API

FastAPI and PostgreSQL backend for the Kinesis academic collaboration prototype.

## Main API areas

- `/users`: registration, institutional-email verification, profiles, and skills
- `/login`: OAuth2 password-form login and JWT access tokens
- `/skills`: skill creation and listing
- `/projects`: project creation, discovery, and mentorship requests
- `/mentors`: availability, pending requests, accept/decline actions, and mentor listing
- `/health`: service health response

Use the root repository instructions to configure PostgreSQL and environment variables. After starting the API, open `/docs` for the generated OpenAPI interface.

The verification flow currently prints a development token to the server console. Configure a transactional email provider before using it outside local development.
