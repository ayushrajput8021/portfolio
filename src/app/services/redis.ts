import { Redis } from '@upstash/redis';
import type { Project } from '../components/sections/ProjectSection';
import { slugify } from '../utils/slug';
import { defaultExperiences, type Experience } from '../data/experiences';

const redis = Redis.fromEnv();

const PROJECTS_KEY = 'projects';
const EXPERIENCES_KEY = 'experiences';

export const redisService = {
	// Get all projects
	async getAllProjects(): Promise<Project[]> {
		try {
			const projects = await redis.get<Project[]>(PROJECTS_KEY);
			return projects || [];
		} catch (error) {
			console.error('Error fetching projects from Redis:', error);
			return [];
		}
	},

	// Get a single project by title
	async getProject(title: string): Promise<Project | null> {
		try {
			const projects = await this.getAllProjects();
			return projects.find((p) => p.title === title) || null;
		} catch (error) {
			console.error('Error fetching project from Redis:', error);
			return null;
		}
	},

	// Get a single project by its slug (matches the slug field or slugified title)
	async getProjectBySlug(slug: string): Promise<Project | null> {
		try {
			const projects = await this.getAllProjects();
			return (
				projects.find((p) => (p.slug ?? slugify(p.title)) === slug) || null
			);
		} catch (error) {
			console.error('Error fetching project by slug from Redis:', error);
			return null;
		}
	},

	// Create a new project
	async createProject(project: Project): Promise<boolean> {
		try {
			const projects = await this.getAllProjects();

			// Check if project with same title exists
			if (projects.some((p) => p.title === project.title)) {
				throw new Error('Project with this title already exists');
			}

			projects.push(project);
			await redis.set(PROJECTS_KEY, projects);
			return true;
		} catch (error) {
			console.error('Error creating project in Redis:', error);
			throw error;
		}
	},

	// Update an existing project
	async updateProject(
		oldTitle: string,
		updatedProject: Project
	): Promise<boolean> {
		try {
			const projects = await this.getAllProjects();
			const index = projects.findIndex((p) => p.title === oldTitle);

			if (index === -1) {
				throw new Error('Project not found');
			}

			projects[index] = updatedProject;
			await redis.set(PROJECTS_KEY, projects);
			return true;
		} catch (error) {
			console.error('Error updating project in Redis:', error);
			throw error;
		}
	},

	// Delete a project
	async deleteProject(title: string): Promise<boolean> {
		try {
			const projects = await this.getAllProjects();
			const filteredProjects = projects.filter((p) => p.title !== title);

			if (filteredProjects.length === projects.length) {
				throw new Error('Project not found');
			}

			await redis.set(PROJECTS_KEY, filteredProjects);
			return true;
		} catch (error) {
			console.error('Error deleting project from Redis:', error);
			throw error;
		}
	},

	// Initialize with default projects (migration helper)
	async initializeProjects(projects: Project[]): Promise<boolean> {
		try {
			await redis.set(PROJECTS_KEY, projects);
			return true;
		} catch (error) {
			console.error('Error initializing projects in Redis:', error);
			throw error;
		}
	},

	// ---------------------------------------------------------------------
	// Experiences
	// ---------------------------------------------------------------------

	// Get all experiences. Lazily seeds the default set on first use.
	async getAllExperiences(): Promise<Experience[]> {
		try {
			const experiences = await redis.get<Experience[]>(EXPERIENCES_KEY);
			if (!experiences || experiences.length === 0) {
				await redis.set(EXPERIENCES_KEY, defaultExperiences);
				return defaultExperiences;
			}
			return experiences;
		} catch (error) {
			console.error('Error fetching experiences from Redis:', error);
			return defaultExperiences;
		}
	},

	async getExperience(id: string): Promise<Experience | null> {
		const experiences = await this.getAllExperiences();
		return experiences.find((e) => e.id === id) || null;
	},

	async createExperience(experience: Experience): Promise<boolean> {
		try {
			const experiences = await this.getAllExperiences();
			if (experiences.some((e) => e.id === experience.id)) {
				throw new Error('Experience with this id already exists');
			}
			experiences.push(experience);
			await redis.set(EXPERIENCES_KEY, experiences);
			return true;
		} catch (error) {
			console.error('Error creating experience in Redis:', error);
			throw error;
		}
	},

	async updateExperience(
		id: string,
		updated: Experience
	): Promise<boolean> {
		try {
			const experiences = await this.getAllExperiences();
			const index = experiences.findIndex((e) => e.id === id);
			if (index === -1) throw new Error('Experience not found');
			experiences[index] = { ...updated, id };
			await redis.set(EXPERIENCES_KEY, experiences);
			return true;
		} catch (error) {
			console.error('Error updating experience in Redis:', error);
			throw error;
		}
	},

	async deleteExperience(id: string): Promise<boolean> {
		try {
			const experiences = await this.getAllExperiences();
			const filtered = experiences.filter((e) => e.id !== id);
			if (filtered.length === experiences.length) {
				throw new Error('Experience not found');
			}
			await redis.set(EXPERIENCES_KEY, filtered);
			return true;
		} catch (error) {
			console.error('Error deleting experience from Redis:', error);
			throw error;
		}
	},
};
