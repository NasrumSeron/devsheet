import { CheatsheetTopic } from '../types/cheatsheet';

export const dockerTopic: CheatsheetTopic = {
  "id": "docker",
  "title": "Docker & Compose",
  "shortTitle": "Docker",
  "categoryLabel": "Containers & Self-Hosting",
  "group": "core",
  "summary": "Docker runs apps in containers: sealed boxes that carry their own libraries, so the app behaves the same on your laptop, a server or a NAS. Compose starts several containers together from one YAML file.",
  "whenToUse": "Use Docker to run databases, web apps and tools without installing them on your machine, to ship your own app with all its dependencies, and to self-host services on a server.",
  "everydayAnalogy": "An image is a recipe; a container is the dish cooked from it. Compose is the menu that says which dishes to serve together and on which plates (ports and folders).",
  "sections": [
    {
      "id": "docker-containers",
      "title": "Running & Inspecting Containers",
      "purpose": "Start containers, see what's running, read logs and get a shell inside.",
      "entries": [
        {
          "id": "docker-ps",
          "title": "List containers",
          "command": "docker ps\ndocker ps -a",
          "explanation": "docker ps shows running containers with their ports. -a also shows stopped ones, which is where crashed containers hide.",
          "alternatives": [
            {
              "command": "docker container ls",
              "note": "newer long form of docker ps"
            },
            {
              "command": "docker ps --format \"table {{.Names}}\\t{{.Status}}\"",
              "note": "only names and status"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "ps",
            "list",
            "containers",
            "running",
            "status"
          ]
        },
        {
          "id": "docker-run",
          "title": "Start a container from an image",
          "command": "docker run -d --name web -p 8080:80 nginx",
          "explanation": "-d runs it in the background, --name gives it a name, -p maps port 8080 on your machine to port 80 in the container. Open http://localhost:8080.",
          "example": "docker run --rm -it python:3.12 python   # throwaway Python shell",
          "alternatives": [
            {
              "command": "docker run -d -v \"$(pwd)/data:/data\" myapp",
              "note": "mount a host folder so data survives"
            },
            {
              "command": "docker run -d --restart unless-stopped nginx",
              "note": "come back after a reboot"
            },
            {
              "command": "docker run -d --env-file .env myapp",
              "note": "pass settings from a file"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "run",
            "start",
            "port",
            "-p",
            "volume",
            "detached"
          ]
        },
        {
          "id": "docker-logs",
          "title": "Read a container's logs",
          "command": "docker logs -f --tail 100 web",
          "explanation": "Shows the last 100 lines and keeps following. First stop when a container misbehaves.",
          "alternatives": [
            {
              "command": "docker logs --since 10m web",
              "note": "last 10 minutes only"
            },
            {
              "command": "docker compose logs -f app",
              "note": "Compose version"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "logs",
            "debug",
            "follow",
            "tail",
            "error"
          ]
        },
        {
          "id": "docker-exec",
          "title": "Open a shell inside a running container",
          "command": "docker exec -it web sh",
          "explanation": "-it gives you an interactive terminal. Use bash instead of sh if the image has it. exit leaves.",
          "alternatives": [
            {
              "command": "docker exec web ls /app",
              "note": "run one command without a shell"
            },
            {
              "command": "docker compose exec app bash",
              "note": "Compose version"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "exec",
            "shell",
            "bash",
            "inside",
            "attach"
          ]
        },
        {
          "id": "docker-stop-rm",
          "title": "Stop, start and remove containers",
          "command": "docker stop web\ndocker start web\ndocker rm web",
          "explanation": "stop shuts it down gracefully; rm deletes the stopped container. Data not in a volume is lost on rm.",
          "caution": "docker rm -f stops and deletes in one go. Anything written inside the container (not in a volume) is gone.",
          "alternatives": [
            {
              "command": "docker restart web",
              "note": "stop + start"
            },
            {
              "command": "docker rm -f web",
              "note": "force: stop and remove"
            }
          ],
          "risk": "destructive",
          "level": "beginner",
          "keywords": [
            "stop",
            "start",
            "rm",
            "remove",
            "restart",
            "delete"
          ]
        },
        {
          "id": "docker-inspect",
          "title": "See resource use and details",
          "command": "docker stats\ndocker inspect --format '{{.State.Status}}' web",
          "explanation": "stats is a live CPU/memory table for all containers. inspect pulls one field from the container's full details.",
          "caution": "A bare docker inspect also prints environment variables, which may include passwords. Use --format to pick fields.",
          "alternatives": [
            {
              "command": "docker stats --no-stream",
              "note": "one snapshot, then exit"
            },
            {
              "command": "docker port web",
              "note": "port mappings only"
            }
          ],
          "risk": "safe",
          "level": "next",
          "keywords": [
            "stats",
            "inspect",
            "cpu",
            "memory",
            "details"
          ]
        }
      ]
    },
    {
      "id": "docker-images",
      "title": "Images & Building",
      "purpose": "Download images, build your own from a Dockerfile, and clean up disk space.",
      "entries": [
        {
          "id": "docker-images-list",
          "title": "List and download images",
          "command": "docker images\ndocker pull python:3.12-slim",
          "explanation": "images lists what's on disk. pull downloads a specific version (tag). Pin tags like 3.12-slim instead of latest so builds don't change under you.",
          "alternatives": [
            {
              "command": "docker image ls",
              "note": "long form of docker images"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "images",
            "pull",
            "tag",
            "download"
          ]
        },
        {
          "id": "docker-build",
          "title": "Build an image from a Dockerfile",
          "command": "docker build -t myapp:1.0 .",
          "explanation": "Reads ./Dockerfile and builds an image called myapp, tagged 1.0. The . is the folder sent to the build.",
          "example": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install -r requirements.txt\nCOPY . .\nCMD [\"python\", \"app.py\"]",
          "alternatives": [
            {
              "command": "docker build --no-cache -t myapp .",
              "note": "rebuild every step from scratch"
            },
            {
              "command": "docker compose build",
              "note": "build the services in compose.yaml"
            }
          ],
          "caution": "Add a .dockerignore (.env, .git, .venv) so secrets and junk aren't copied into the image.",
          "risk": "changes",
          "level": "next",
          "keywords": [
            "build",
            "dockerfile",
            "image",
            "tag"
          ]
        },
        {
          "id": "docker-cleanup",
          "title": "Free disk space",
          "command": "docker system df\ndocker image prune",
          "explanation": "system df shows how much space images, containers and volumes use. image prune removes unused, untagged images.",
          "caution": "docker system prune -a --volumes deletes every unused image AND unused volumes, which can hold database data.",
          "alternatives": [
            {
              "command": "docker system prune",
              "note": "stopped containers, unused networks, dangling images"
            },
            {
              "command": "docker rmi myapp:old",
              "note": "remove one image"
            }
          ],
          "risk": "destructive",
          "level": "next",
          "keywords": [
            "prune",
            "clean",
            "disk",
            "space",
            "rmi"
          ]
        }
      ]
    },
    {
      "id": "docker-compose",
      "title": "Docker Compose",
      "purpose": "Run a multi-container app (app + database + cache) from one compose.yaml.",
      "entries": [
        {
          "id": "compose-up-down",
          "title": "Start and stop the whole stack",
          "command": "docker compose up -d\ndocker compose down",
          "explanation": "up -d creates and starts every service in the background. down stops and removes the containers and network (anything not in a volume is lost) but keeps volumes.",
          "caution": "docker compose down -v also deletes the named volumes: your database data.",
          "alternatives": [
            {
              "command": "docker-compose up -d",
              "note": "old v1 command with a hyphen; same idea, now replaced"
            },
            {
              "command": "docker compose up -d --build",
              "note": "rebuild images first"
            },
            {
              "command": "docker compose stop",
              "note": "stop but keep containers"
            }
          ],
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "compose",
            "up",
            "down",
            "stack",
            "start",
            "stop"
          ]
        },
        {
          "id": "compose-ps-logs",
          "title": "Check the stack",
          "command": "docker compose ps\ndocker compose logs -f",
          "explanation": "Run inside the folder that holds compose.yaml. ps shows each service's state; logs follows all of them.",
          "alternatives": [
            {
              "command": "docker compose logs -f db",
              "note": "one service only"
            },
            {
              "command": "docker compose config --services",
              "note": "list service names"
            }
          ],
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "compose",
            "ps",
            "logs",
            "status"
          ]
        },
        {
          "id": "compose-file",
          "title": "A minimal compose.yaml",
          "command": "services:\n  app:\n    build: .\n    ports:\n      - \"8000:8000\"\n    env_file: .env\n    depends_on:\n      - db\n  db:\n    image: postgres:16\n    volumes:\n      - dbdata:/var/lib/postgresql/data\n    env_file: .env\nvolumes:\n  dbdata:",
          "explanation": "Two services: your app built from the local Dockerfile, and Postgres with its data in a named volume so it survives restarts.",
          "caution": "Keep passwords in .env (git-ignored), not in compose.yaml.",
          "risk": "safe",
          "level": "next",
          "keywords": [
            "compose.yaml",
            "yaml",
            "services",
            "volumes",
            "ports"
          ]
        }
      ]
    },
    {
      "id": "docker-recipes",
      "kind": "recipes",
      "title": "keep containers healthy",
      "purpose": "Short step-by-step jobs that combine the commands above.",
      "entries": [
        {
          "id": "docker-recipe-update",
          "title": "Update a Compose app to the newest image",
          "command": "# Download newer images\ndocker compose pull\n# Recreate only what changed\ndocker compose up -d\n# Remove the old images\ndocker image prune",
          "explanation": "Back up volumes first if the update includes a database version jump.",
          "risk": "changes",
          "level": "beginner",
          "keywords": [
            "update",
            "upgrade",
            "pull",
            "compose",
            "recipe"
          ]
        },
        {
          "id": "docker-recipe-restarting",
          "title": "A container keeps restarting",
          "command": "# Status and exit code\ndocker ps -a\n# The error is usually in the last lines\ndocker logs --tail 50 web\n# Exit code and restart count\ndocker inspect --format '{{.State.ExitCode}} {{.RestartCount}}' web",
          "explanation": "Exit code 137 often means it ran out of memory; 1 is usually an app error shown in the logs.",
          "risk": "safe",
          "level": "beginner",
          "keywords": [
            "restarting",
            "crash",
            "exit code",
            "debug",
            "recipe"
          ]
        }
      ]
    }
  ]
};
