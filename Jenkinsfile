#!groovy

pipeline {
  agent {
    kubernetes {
      yaml '''
spec:
  hostNetwork: true
  dnsPolicy: ClusterFirstWithHostNet
  hostAliases:
    - hostnames:
        - github.roving.com
      ip: 192.168.254.127
  containers:
    - name:  node
      image: node:20.13.1-bookworm
      imagePullPolicy: IfNotPresent
      securityContext:
        runAsUser: 1000
      command:
        - sleep
      args:
        - infinity
      resources:
        requests:
          cpu: 0.5
          memory: 256Mi
      '''
      defaultContainer 'node'
    }
  }
  parameters {
    booleanParam(
      name: 'RUN_DEPLOY',
      defaultValue: false,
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
    stage('Deploy Wiki') {
      when {
        anyOf {
          expression { params.RUN_DEPLOY }
          branch 'main'
        }
      }
      steps {
        script {
          git.setupGlobalConfig()
          withCredentials([usernamePassword(credentialsId: 'buildmaster_github_api_token', usernameVariable: 'GIT_USER', passwordVariable: 'GIT_PASS')]) {
            sh 'npm run deploy'
          }
        }
      }
    }
  }
}
