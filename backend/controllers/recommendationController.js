const User = require("../models/User");
const Job = require("../models/Job");
const { fetchAdzunaJobs } = require("../services/adzunaService");

// ==========================================
// AI JOB RECOMMENDATIONS
// ==========================================

const getRecommendedJobs = async (req, res) => {
    try {

        const { userId } = req.params;

        // Find candidate
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Candidate skills
        const candidateSkills = (user.skills || []).map(
            skill => skill.toLowerCase().trim()
        );

        // Get only open jobs
        const [localJobs, liveJobs] = await Promise.all([
            Job.find({ status: "Open" }),
            fetchAdzunaJobs({ resultsPerPage: 30 })
        ]);
        const localExternalIds = new Set(localJobs.map(job => job.externalId));
        const jobs = [
            ...localJobs.map(job => job.toObject()),
            ...liveJobs.filter(job => !localExternalIds.has(job._id))
        ];

        // Calculate matching score
        const recommendedJobs = jobs.map(job => {

            const jobSkills = (job.skills || []).map(
                skill => skill.toLowerCase().trim()
            );

            if (jobSkills.length === 0) {
                return {
                    ...job,
                    matchScore: 0,
                    matchedSkills: []
                };
            }

            const matchedSkills = jobSkills.filter(
                skill => candidateSkills.includes(skill)
            );

            const matchScore = Math.round(
                (matchedSkills.length / jobSkills.length) * 100
            );

            return {
                ...job,
                matchScore,
                matchedSkills
            };

        });

        // Highest match first
        recommendedJobs.sort(
            (a, b) => b.matchScore - a.matchScore
        );

        res.status(200).json({
            success: true,
            candidateSkills,
            recommendations: recommendedJobs
        });

    } catch (error) {

        console.log("Recommendation Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    getRecommendedJobs
};
