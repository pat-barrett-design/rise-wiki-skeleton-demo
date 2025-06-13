#!groovy

pipeline {
  agent {
    kubernetes {
      inheritFrom 'node-20'
      defaultContainer 'build'
    }
  }
  parameters {
    booleanParam(
      name: 'RUN_DEPLOY',
      defaultValue: (env.BRANCH_NAME == 'main'),
      description: 'Deploy Wiki, always true for main'
    )
  }
  environment {
    GITHUB_HOST = 'github.roving.com'
  }
  stages {
    stage('Lint') {
      steps {
        script {
          sh 'npm install'
          sh 'npm run lint:fix'
        }
      }
    }
    stage('Build') {
      when {
        expression { !params.RUN_DEPLOY }
      }
      steps {
        script {
          sh 'npm run build'
        }
      }
    }
    stage('Deploy Wiki') {
      when {
        expression { params.RUN_DEPLOY }
      }
      steps {
        script {
          git.setupGlobalConfig()
          withCredentials([usernamePassword(credentialsId: 'buildmaster-github-api-user', usernameVariable: 'GIT_USER', passwordVariable: 'GIT_PASS')]) {
            sh 'npm run deploy'
          }
        }
      }
    }
  }
}
