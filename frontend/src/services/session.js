export function startSession({ token, user }) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return user.role === "recruiter" ? "/recruiter-dashboard" : "/dashboard";
}
