#! /bin/bash

# Initialize variables
BRANCH=""
VERCEL_TOKEN=""

# Parse command line arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --token)
      VERCEL_TOKEN="$2"
      shift 2
      ;;
    *)
      if [ -z "$BRANCH" ]; then
        BRANCH="$1"
      fi
      shift
      ;;
  esac
done

# If no branch specified, use current git branch
if [ -z "$BRANCH" ]; then
  BRANCH=$(git rev-parse --abbrev-ref HEAD)
  echo "No branch specified, using git branch: $BRANCH"
else
  echo "Using specified branch: $BRANCH"
fi

# Set VERCEL_TOKEN environment variable if provided
if [ -n "$VERCEL_TOKEN" ]; then
  export VERCEL_TOKEN
  echo "Vercel token set from command line argument"
fi

echo "Current branch: $BRANCH"

# Build vercel command with optional token
VERCEL_CMD="vercel"
if [ -n "$VERCEL_TOKEN" ]; then
  VERCEL_CMD="$VERCEL_CMD --token $VERCEL_TOKEN"
fi

if [ "$BRANCH" = "main" ]; then
  echo "Deploying to production..."
  # Production deployment with -prod alias
  $VERCEL_CMD --prod --yes
else
  echo "Deploying preview for branch: $BRANCH"
  # Preview deployment with branch name as alias
  $VERCEL_CMD deploy >deployment-url.txt 2>output.log
  # check the exit code
  code=$?
  echo "Vercel deploy exit code: $code"

  if [ $code -eq 0 ]; then
      # Now you can use the deployment url from stdout for the next step of your workflow
      deploymentUrl=`cat deployment-url.txt`
      echo "Deployment URL: $deploymentUrl"
      echo "Setting alias: br-$BRANCH-v3-bubble-ag.vercel.app"
      $VERCEL_CMD alias $deploymentUrl br-$BRANCH-v3-bubble-ag.vercel.app
  else
      # Handle the error
      errorMessage=`cat output.log`
      echo "There was an error: $errorMessage"
      echo "Full error output:"
      cat output.log
      exit 1
  fi
fi
