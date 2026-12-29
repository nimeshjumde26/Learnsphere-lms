# LearnSphere --- Day 1 Progress Report

> **Status:** Security Module 1 completed and pushed to GitHub\
> **Branch:** `main`\
> **Latest RBAC commit:** `ba1bbf0`

Today, we completed the first major security module of LearnSphere. We
implemented JWT authentication, enrollment ownership authorization, and
Role-Based Access Control (RBAC), tested the functionality using
Postman, and successfully pushed all changes to GitHub `main`.

## Table of contents

-   [1. Backend --- JWT Authentication](#1-backend--jwt-authentication)
-   [2. Backend --- Enrollment Ownership
    Authorization](#2-backend--enrollment-ownership-authorization)
-   [3. Frontend --- JWT Integration](#3-frontend--jwt-integration)
-   [4. Backend --- Role-Based Access
    Control](#4-backend--role-based-access-control-rbac)
-   [5. Testing Completed](#5-testing-completed)
-   [6. GitHub --- Commit and Push](#6-github--commit-and-push)
-   [7. What We Learned](#7-what-we-learned-today)
-   [8. Module Status Tracker](#8-learnsphere--updated-module-status)
-   [9. Next Steps](#9-next-steps)

------------------------------------------------------------------------

## 1. Backend --- JWT Authentication

Implemented JWT-based authentication using Spring Security.

-   [x] Created `AuthController` and `AuthService`.
-   [x] Implemented `JwtService` for generating and validating JWT
    tokens.
-   [x] Added JWT configuration.
-   [x] Configured Spring Security as stateless.
-   [x] Allowed public access to authentication endpoints and
    `GET /api/courses`.
-   [x] Protected the remaining endpoints with authentication.
-   [x] Used environment variables for sensitive configuration.

## 2. Backend --- Enrollment Ownership Authorization

Updated enrollment logic so users can access only their own enrollments.

-   [x] Enrollment is associated with the authenticated user from the
    JWT.
-   [x] Added `GET /api/enrollments/me` to fetch the logged-in user's
    enrollments.
-   [x] Updated enrollment creation to use the authenticated username.
-   [x] Added ownership validation before marking an enrollment as
    completed.
-   [x] Added `@JsonIgnore` to the password field to prevent password
    hashes from appearing in API responses.

## 3. Frontend --- JWT Integration

Connected the React frontend to the secured backend.

-   [x] Created a shared Axios instance in `api.js`.
-   [x] Added an Axios request interceptor to attach the JWT access
    token.
-   [x] Updated login to store the access token.
-   [x] Updated course and enrollment API calls to use the shared Axios
    instance.
-   [x] Updated My Courses to fetch the logged-in user's enrollments.
-   [x] Added handling for authorization failures.

## 4. Backend --- Role-Based Access Control (RBAC)

Implemented role-based authorization using Spring Security.

### User roles

-   `ROLE_STUDENT`
-   `ROLE_INSTRUCTOR`
-   `ROLE_ADMIN`

### Implementation checklist

-   [x] Added a `role` field to the User entity.
-   [x] Configured public registration to assign `ROLE_STUDENT` by
    default.
-   [x] Added the user's role as a claim in the JWT.
-   [x] Updated `JwtService.generateToken()` to accept username and
    role.
-   [x] Created a custom `JwtAuthenticationConverter`.
-   [x] Configured Spring Security to extract roles from the JWT.
-   [x] Applied `hasAnyRole()` restrictions to protected endpoints.

### Permission matrix

  Operation                   Student   Instructor   Admin
  ------------------------- --------- ------------ -------
  View courses                    Yes          Yes     Yes
  Create courses                   No          Yes     Yes
  Enroll in courses               Yes           No     Yes
  Complete own enrollment         Yes           No   Yes\*

\* The existing enrollment ownership check still applies.

## 5. Testing Completed

Verified authentication, ownership, and role-based authorization using
Postman.

  Test scenario                                Expected / observed result
  -------------------------------------------- ----------------------------
  Backend startup                              Successful
  Login and JWT authentication                 Successful
  Fetch own enrollments                        `200 OK`
  Create enrollment with JWT                   Successful
  Access another user's enrollment             Restricted
  Complete another user's enrollment           `403 Forbidden`
  Password hash in API response                Hidden
  Student creates course                       `403 Forbidden`
  Instructor creates course                    `200 OK`
  Admin creates course                         `200 OK`
  Student enrolls in course                    `200 OK`
  Instructor enrolls in course                 `403 Forbidden`
  Student completes own enrollment             `200 OK`
  Bob attempts to complete Alex's enrollment   `403 Forbidden`

## 6. GitHub --- Commit and Push

**Repository:**
[nimeshjumde26/Learnsphere-lms](https://github.com/nimeshjumde26/Learnsphere-lms)

-   **Branch:** `main`
-   **Latest RBAC commit:** `ba1bbf0`
-   **Commit message:** `Implement role-based access control with JWT`

Four files modified and pushed:

1.  `SecurityConfig.java`
2.  `User.java`
3.  `AuthService.java`
4.  `JwtService.java`

Push completed successfully: `212ce08 → ba1bbf0`.

## 7. What We Learned Today

-   [x] JWT authentication and token validation.
-   [x] Spring Security configuration.
-   [x] Stateless authentication.
-   [x] Authentication versus authorization.
-   [x] Extracting the authenticated user from a JWT.
-   [x] Resource ownership validation.
-   [x] Axios interceptors for secured API calls.
-   [x] Testing protected REST APIs with Postman.
-   [x] Role-Based Access Control (RBAC).
-   [x] JWT custom claims and authority conversion.
-   [x] `hasAnyRole()` and role-based endpoint restrictions.
-   [x] HTTP `401` versus `403` responses.
-   [x] Securing public registration against privilege escalation.
-   [x] Git staging, commits, and pushing changes to GitHub.

## 8. LearnSphere --- Updated Module Status

Use the GitHub task-list checkboxes below to track progress as the
project evolves.

-   [x] Basic user registration and login
-   [x] JWT authentication
-   [x] Enrollment ownership authorization
-   [x] Role-based authorization
-   [x] Backend security testing
-   [x] Frontend JWT integration
-   [ ] Refresh token implementation
-   [ ] Frontend role-based UI
-   [ ] Frontend routing and navigation polish
-   [ ] Production-ready role management

## 9. Next Steps

The next development milestone will focus on:

-   [ ] Implement refresh tokens.
-   [ ] Renew access tokens without requiring users to log in again.
-   [ ] Implement refresh-token expiration and revocation.
-   [ ] Integrate refresh-token handling into the frontend.
-   [ ] Add role-based frontend navigation and UI restrictions.
-   [ ] Implement further security improvements.

------------------------------------------------------------------------

## Today's Achievement

LearnSphere has evolved from a basic student enrollment application into
a JWT-secured application with user-specific resource ownership and
role-based access control for Students, Instructors, and Administrators.

**Day 1: Authentication + Authorization + RBAC --- Completed and pushed
to GitHub!** 🚀

------------------------------------------------------------------------

*Project repository: [LearnSphere
LMS](https://github.com/nimeshjumde26/Learnsphere-lms)*
