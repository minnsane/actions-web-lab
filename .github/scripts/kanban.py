import json, subprocess
project='PVT_kwHOAQ75Ss4Bx0kh'
field='PVTSSF_lAHOAQ75Ss4Bx0khzhvq-Bg'
def api(query):
    return json.loads(subprocess.check_output(['gh','api','graphql','-f','query='+query],timeout=45))['data']
def status(issue):
    if issue['closed']: return 'e17be929'
    if any(p['state']=='OPEN' and not p['isDraft'] for p in issue['closedByPullRequestsReferences']['nodes']): return '75cde9fb'
    if issue['assignees']['totalCount'] or any(p['state']=='OPEN' for p in issue['closedByPullRequestsReferences']['nodes']): return '377817ad'
    return 'e9fbbc67'
def sync():
    if api('{viewer{projectV2(number:1){id}}}')["viewer"]["projectV2"]["id"] != project: raise RuntimeError("Unexpected project")
    cursor=None
    while True:
        result=api('''{repository(owner:"minnsane",name:"actions-web-lab"){issues(first:50,after:%s){
        pageInfo{hasNextPage endCursor} nodes{id number closed assignees(first:1){totalCount}
        closedByPullRequestsReferences(first:50,includeClosedPrs:false){nodes{state isDraft}}
        projectItems(first:50){nodes{id project{id} fieldValueByName(name:"Status"){... on ProjectV2ItemFieldSingleSelectValue{optionId}}}}}}}}'''%json.dumps(cursor))['repository']['issues']
        print("Issues checked:", len(result["nodes"]))
        for issue in result['nodes']:
            target=status(issue)
            item=next((i for i in issue['projectItems']['nodes'] if i['project']['id']==project),None)
            if not item:
                item=api('mutation{addProjectV2ItemById(input:{projectId:"%s",contentId:"%s"}){item{id}}}'%(project,issue['id']))['addProjectV2ItemById']['item']
            if (item.get('fieldValueByName') or {}).get('optionId')!=target:
                api('mutation{updateProjectV2ItemFieldValue(input:{projectId:"%s",itemId:"%s",fieldId:"%s",value:{singleSelectOptionId:"%s"}}){clientMutationId}}'%(project,item['id'],field,target))
                print(issue['number'],target)
        if not result['pageInfo']['hasNextPage']:break
        cursor=result['pageInfo']['endCursor']
if __name__=='__main__': sync()
